type SummaryCardProps = {
  title: string;
  count: number;
  description: string;
  tone: "neutral" | "blue" | "amber";
};

const SummaryCard = ({ title, count, description, tone }: SummaryCardProps) => {
  const toneClasses = {
    neutral: "border-slate-200 bg-white text-slate-900",
    blue: "border-blue-600 bg-blue-600 text-white",
    amber: "border-amber-400 bg-amber-400 text-slate-900",
  };
  const descriptionClasses = {
    neutral: "text-slate-500",
    blue: "text-blue-100",
    amber: "text-amber-950/70",
  };

  return (
    <div className={`min-h-32 rounded-xl border p-5 ${toneClasses[tone]}`}>
      <h2 className="text-sm font-medium">{title}</h2>
      <p className="mt-4 text-3xl font-semibold tracking-tight">{count}</p>
      <p className={`mt-2 text-xs ${descriptionClasses[tone]}`}>{description}</p>
    </div>
  );
};

export default SummaryCard;
