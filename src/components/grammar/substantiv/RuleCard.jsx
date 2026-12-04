import PackTable from "./PackTable";

export default function RuleCard({ rule }) {
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2">
        <span className="mt-0.5 shrink-0 rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-bold text-primary">
          {rule.id}
        </span>
        <h2 className="text-lg font-bold leading-tight">{rule.title}</h2>
      </div>

      {rule.intro && <p className="text-sm leading-relaxed">{rule.intro}</p>}

      {rule.table && <PackTable head={rule.table.head} rows={rule.table.rows} />}

      {rule.bullets && (
        <ul className="space-y-1.5 text-sm leading-relaxed">
          {rule.bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-primary">•</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}