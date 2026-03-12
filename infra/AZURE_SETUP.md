# Azure Infrastructure Setup for SNJLite

## Architecture (3 Resources Total)

```
┌─────────────────────────────────────────────────────┐
│                    Azure                            │
│                                                     │
│  ┌─────────────────┐    ┌─────────────────────┐    │
│  │  App Service     │    │  PostgreSQL Flexible │    │
│  │  (B2 tier)      │◄──►│  Server (B1ms)      │    │
│  │                 │    │                     │    │
│  │  Node.js API    │    │  snjlite DB         │    │
│  │  + React build  │    └─────────────────────┘    │
│  └─────────────────┘                               │
│         │                ┌─────────────────────┐    │
│         └───────────────►│  Blob Storage (opt) │    │
│                          │  CV file uploads    │    │
│                          └─────────────────────┘    │
└─────────────────────────────────────────────────────┘
```

**Monthly cost estimate:**
- App Service B2: ~£25/mo
- PostgreSQL B1ms: ~£12/mo
- Blob Storage: ~£1/mo (minimal for CV files)
- **Total: ~£38/mo**

---

## Step-by-Step Setup

### 1. Create Azure Resources (Azure Portal or CLI)

```bash
# Install Azure CLI if needed
# Login
az login

# Set variables
RESOURCE_GROUP="snjlite-rg"
LOCATION="uksouth"
APP_NAME="snjlite-app"          # Must be globally unique
DB_SERVER="snjlite-db"          # Must be globally unique
DB_NAME="snjlite"
DB_USER="snjliteadmin"
DB_PASSWORD="YourStrongPassword123!"
STORAGE_ACCOUNT="snjlitestorage"  # Must be globally unique, lowercase, 3-24 chars

# Create resource group
az group create --name $RESOURCE_GROUP --location $LOCATION

# Create PostgreSQL Flexible Server
az postgres flexible-server create \
  --name $DB_SERVER \
  --resource-group $RESOURCE_GROUP \
  --location $LOCATION \
  --admin-user $DB_USER \
  --admin-password $DB_PASSWORD \
  --sku-name Standard_B1ms \
  --tier Burstable \
  --version 15 \
  --storage-size 32 \
  --public-access 0.0.0.0

# Create the database
az postgres flexible-server db create \
  --server-name $DB_SERVER \
  --resource-group $RESOURCE_GROUP \
  --database-name $DB_NAME

# Create App Service Plan
az appservice plan create \
  --name snjlite-plan \
  --resource-group $RESOURCE_GROUP \
  --location $LOCATION \
  --sku B2 \
  --is-linux

# Create Web App
az webapp create \
  --name $APP_NAME \
  --resource-group $RESOURCE_GROUP \
  --plan snjlite-plan \
  --runtime "NODE:20-lts"

# Create Storage Account (optional, for CV uploads)
az storage account create \
  --name $STORAGE_ACCOUNT \
  --resource-group $RESOURCE_GROUP \
  --location $LOCATION \
  --sku Standard_LRS

# Create blob container
az storage container create \
  --name snjlite-cvs \
  --account-name $STORAGE_ACCOUNT \
  --public-access blob
```

### 2. Configure App Service Environment Variables

```bash
# Get storage connection string
STORAGE_CONNECTION=$(az storage account show-connection-string \
  --name $STORAGE_ACCOUNT \
  --resource-group $RESOURCE_GROUP \
  --query connectionString -o tsv)

# Set app settings
az webapp config appsettings set \
  --name $APP_NAME \
  --resource-group $RESOURCE_GROUP \
  --settings \
    NODE_ENV=production \
    PORT=8080 \
    JWT_SECRET="$(openssl rand -hex 64)" \
    JWT_EXPIRES_IN=7d \
    DATABASE_URL="postgresql://${DB_USER}:${DB_PASSWORD}@${DB_SERVER}.postgres.database.azure.com:5432/${DB_NAME}?sslmode=require" \
    AZURE_STORAGE_CONNECTION_STRING="$STORAGE_CONNECTION" \
    AZURE_STORAGE_CONTAINER_NAME="snjlite-cvs" \
    WEBSITE_NODE_DEFAULT_VERSION="~20" \
    SCM_DO_BUILD_DURING_DEPLOYMENT=true
```

### 3. Configure Startup Command

```bash
az webapp config set \
  --name $APP_NAME \
  --resource-group $RESOURCE_GROUP \
  --startup-file "node src/app.js"
```

### 4. Set Up Database

Connect to your PostgreSQL server and run the schema:

```bash
# Allow your current IP to connect (for initial setup)
MY_IP=$(curl -s https://ipinfo.io/ip)
az postgres flexible-server firewall-rule create \
  --name $DB_SERVER \
  --resource-group $RESOURCE_GROUP \
  --rule-name AllowMyIP \
  --start-ip-address $MY_IP \
  --end-ip-address $MY_IP

# Run schema (from your local machine)
DATABASE_URL="postgresql://${DB_USER}:${DB_PASSWORD}@${DB_SERVER}.postgres.database.azure.com:5432/${DB_NAME}?sslmode=require" \
  node server/src/db/init.js --seed
```

### 5. Deploy via GitHub Actions

1. Get publish profile:
```bash
az webapp deployment list-publishing-profiles \
  --name $APP_NAME \
  --resource-group $RESOURCE_GROUP \
  --xml
```

2. In your GitHub repo → Settings → Secrets → Add `AZURE_WEBAPP_PUBLISH_PROFILE` with the XML output.

3. Update `AZURE_WEBAPP_NAME` in `infra/azure-deploy.yml` to match your app name.

4. Push to `main` — GitHub Actions will build and deploy automatically.

---

## Local Development

```bash
# 1. Clone and install
npm run install:all

# 2. Set up local PostgreSQL (or use a cloud dev DB)
# Create a .env file in server/
cp server/.env.example server/.env
# Edit server/.env with your local DB connection string

# 3. Initialize the database
cd server && npm run db:init -- --seed

# 4. Start both server and client
cd .. && npm run dev
# Server: http://localhost:5000
# Client: http://localhost:5173
```

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `JWT_SECRET` | ✅ | Long random string for signing tokens |
| `JWT_EXPIRES_IN` | ✅ | Token expiry e.g. `7d` |
| `PORT` | ✅ | Server port (8080 on App Service) |
| `NODE_ENV` | ✅ | `production` or `development` |
| `CLIENT_URL` | Dev only | `http://localhost:5173` in dev |
| `AZURE_STORAGE_CONNECTION_STRING` | Optional | For CV file uploads |
| `AZURE_STORAGE_CONTAINER_NAME` | Optional | Blob container name |
