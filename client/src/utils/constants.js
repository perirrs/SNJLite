export const SN_MODULES = [
  'ITSM', 'ITOM', 'ITAM', 'HRSD', 'CSM', 'FSM', 'GRC',
  'SecOps', 'SPM', 'App Engine', 'Integration Hub', 'Now Assist',
  'CMDB', 'Flow Designer', 'Creator Workflows', 'Discovery', 'TSOM',
];

export const SN_CERTIFICATIONS = [
  'CSA', 'CAD', 'CIS-ITSM', 'CIS-ITOM', 'CIS-HRSD', 'CIS-CSM',
  'CIS-GRC', 'CIS-SecOps', 'CIS-FSM', 'CIS-SPM', 'CTA', 'CES',
];

export const EXPERIENCE_LEVELS = [
  { value: 'junior', label: 'Junior (0–2 yrs)' },
  { value: 'mid', label: 'Mid-level (2–5 yrs)' },
  { value: 'senior', label: 'Senior (5–8 yrs)' },
  { value: 'lead', label: 'Lead / Principal (8+ yrs)' },
  { value: 'architect', label: 'Architect' },
];

export const JOB_TYPES = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'freelance', label: 'Freelance' },
];

export const APPLICATION_STATUSES = {
  applied: { label: 'Applied', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  viewed: { label: 'Viewed', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  shortlisted: { label: 'Shortlisted', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  interview: { label: 'Interview', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  offer: { label: 'Offer', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  rejected: { label: 'Rejected', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  withdrawn: { label: 'Withdrawn', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' },
};

export const MODULE_COLORS = {
  ITSM: 'bg-blue-500/20 text-blue-300',
  ITOM: 'bg-purple-500/20 text-purple-300',
  ITAM: 'bg-indigo-500/20 text-indigo-300',
  HRSD: 'bg-pink-500/20 text-pink-300',
  CSM: 'bg-green-500/20 text-green-300',
  FSM: 'bg-cyan-500/20 text-cyan-300',
  GRC: 'bg-yellow-500/20 text-yellow-300',
  SecOps: 'bg-red-500/20 text-red-300',
  SPM: 'bg-orange-500/20 text-orange-300',
  'App Engine': 'bg-orange-500/20 text-orange-300',
  'Integration Hub': 'bg-violet-500/20 text-violet-300',
  'Now Assist': 'bg-teal-500/20 text-teal-300',
  CMDB: 'bg-emerald-500/20 text-emerald-300',
  'Flow Designer': 'bg-sky-500/20 text-sky-300',
};

export const JOB_TYPE_COLORS = {
  'full-time': 'bg-emerald-500/20 text-emerald-300',
  contract: 'bg-orange-500/20 text-orange-300',
  'part-time': 'bg-sky-500/20 text-sky-300',
  freelance: 'bg-purple-500/20 text-purple-300',
};

export const formatSalary = (min, max, currency = 'GBP') => {
  const sym = currency === 'GBP' ? '£' : currency === 'USD' ? '$' : '€';
  const fmt = (n) => n >= 1000 ? `${sym}${(n / 1000).toFixed(0)}k` : `${sym}${n}`;
  if (min && max) return `${fmt(min)}–${fmt(max)}`;
  if (min) return `From ${fmt(min)}`;
  if (max) return `Up to ${fmt(max)}`;
  return 'Negotiable';
};
