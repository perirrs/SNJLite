const fs = require('fs');
const path = require('path');
const db = require('./index');

async function init() {
  try {
    console.log('Initializing database...');
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await db.query(schema);
    console.log('Schema created successfully.');

    if (process.argv.includes('--seed')) {
      const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
      await db.query(seed);
      console.log('Seed data inserted.');
    }

    console.log('Database initialization complete.');
    process.exit(0);
  } catch (err) {
    console.error('Database init failed:', err);
    process.exit(1);
  }
}

init();
