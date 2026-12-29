import { RESULTS } from "@/data/experience";

function Bar({
  label,
  text,
  share,
  strong,
}: {
  label: string;
  text: string;
  share: number;
  strong?: boolean;
}) {
  return (
    <div className="grid grid-cols-[3.75rem_1fr] items-center gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex items-center gap-3">
        <span
          aria-hidden
          className={`h-3 shrink-0 rounded-sm ${strong ? "bg-brand" : "bg-muted-foreground/40"}`}
          style={{ width: `${share * 70}%` }}
        />
        <span className={`whitespace-nowrap ${strong ? "font-bold" : ""}`}>
          {text}
        </span>
      </dd>
    </div>
  );
}

export function Results() {
  return (
    <ul className="space-y-10">
      {RESULTS.map(({ label, before, after, how }) => (
        <li key={label}>
          <h3 className="font-bold">{label}</h3>
          <dl className="mt-3 space-y-1.5">
            <Bar label="Before" text={before.text} share={1} />
            <Bar
              label="After"
              text={after.text}
              share={after.value / before.value}
              strong
            />
          </dl>
          <p className="mt-3 text-muted-foreground">{how}</p>
        </li>
      ))}
    </ul>
  );
}
