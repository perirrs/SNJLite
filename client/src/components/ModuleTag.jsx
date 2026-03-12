import { MODULE_COLORS } from '../utils/constants';

export default function ModuleTag({ module }) {
  const color = MODULE_COLORS[module] || 'bg-slate-600/40 text-slate-300';
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${color}`}>
      {module}
    </span>
  );
}
