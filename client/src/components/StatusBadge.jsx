import { APPLICATION_STATUSES } from '../utils/constants';

export default function StatusBadge({ status }) {
  const cfg = APPLICATION_STATUSES[status] || APPLICATION_STATUSES.applied;
  return (
    <span className={`inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full border ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}
