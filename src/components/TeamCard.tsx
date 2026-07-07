import Avatar from "./Avatar";

type Badge = { label: string; top: string; left: string; rotate: string };

export default function TeamCard({
  initials,
  name,
  title,
  years,
  companies,
  offsetClass = "",
}: {
  initials: string;
  name: string;
  title: string;
  years: string;
  companies: string[];
  offsetClass?: string;
}) {
  // Deterministic scatter positions around the avatar, up to 4 companies.
  const positions: Badge[] = [
    { label: companies[0], top: "-8%", left: "58%", rotate: "-3deg" },
    { label: companies[1], top: "62%", left: "68%", rotate: "2deg" },
    { label: companies[2], top: "78%", left: "-12%", rotate: "-2deg" },
    { label: companies[3], top: "6%", left: "-18%", rotate: "3deg" },
  ].filter((p) => Boolean(p.label));

  return (
    <div className={`group relative w-full max-w-[280px] ${offsetClass}`}>
      <div className="relative mx-auto h-40 w-40">
        <Avatar initials={initials} size={160} />
        {positions.map((p) => (
          <span
            key={p.label}
            className="pointer-events-none absolute whitespace-nowrap rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-slate opacity-0 shadow-sm transition-all duration-500 ease-out group-hover:opacity-100"
            style={{
              top: p.top,
              left: p.left,
              transform: `rotate(${p.rotate})`,
            }}
          >
            {p.label}
          </span>
        ))}
      </div>
      <div className="mt-6 text-center">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
          {name}
        </h3>
        <p className="mt-1 text-sm text-slate">{title}</p>
        <p className="mt-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-brick">
          {years}
        </p>
      </div>
    </div>
  );
}
