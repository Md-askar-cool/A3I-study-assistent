// frontend/src/components/ProgressBar.jsx
export default function ProgressBar({ percent, label }) {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-sm text-ink/70">{label}</span>
        <span className="font-mono text-xs text-teal-600">{percent}%</span>
      </div>
      <div className="w-full bg-line/60 rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-teal-400 to-marigold-400 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
