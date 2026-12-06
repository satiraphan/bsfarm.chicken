import { useMemo, useState } from 'react';
import { Droplets, Egg, ThermometerSun } from 'lucide-react';

const quickActions = [
  { label: 'Bird Death', icon: Egg, color: 'bg-emerald-600' },
  { label: 'Feed', icon: Egg, color: 'bg-sky-600' },
  { label: 'Temp', icon: ThermometerSun, color: 'bg-amber-500' },
  { label: 'Water', icon: Droplets, color: 'bg-cyan-600' },
];

export default function WorkerLogForm() {
  const [selectedAction, setSelectedAction] = useState('Bird Death');
  const [inputValue, setInputValue] = useState('');
  const [lastEntry, setLastEntry] = useState('Ready');

  const displayValue = useMemo(() => (inputValue ? inputValue : '0'), [inputValue]);

  const appendValue = (value) => {
    if (value === '.') {
      setInputValue((current) => (current.includes('.') ? current : `${current || '0'}.`));
      return;
    }

    if (value === 'OK') {
      if (inputValue) {
        setLastEntry(`${selectedAction}: ${inputValue}`);
        setInputValue('');
      }
      return;
    }

    setInputValue((current) => `${current}${value}`);
  };

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-slate-900">Worker Entry</h3>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
          {selectedAction}
        </span>
      </div>

      <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-center">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Current value</div>
        <div className="mt-2 text-3xl font-bold text-slate-900">{displayValue}</div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3">
        {quickActions.map(({ label, icon: Icon, color }) => (
          <button
            key={label}
            type="button"
            onClick={() => setSelectedAction(label)}
            className={`flex min-h-[80px] flex-col items-center justify-center gap-2 rounded-2xl text-white ${color} ${selectedAction === label ? 'ring-4 ring-slate-200' : ''}`}
          >
            <Icon size={28} />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', 'OK'].map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => appendValue(key)}
            className="min-h-[52px] rounded-xl border border-slate-200 bg-slate-50 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {key}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
        Last entry: {lastEntry}
      </div>
    </div>
  );
}
