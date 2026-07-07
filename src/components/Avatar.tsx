export default function Avatar({
  initials,
  size = 128,
}: {
  initials: string;
  size?: number;
}) {
  return (
    <div
      className="flex items-center justify-center rounded-full border border-line bg-cloud font-[family-name:var(--font-display)] font-semibold text-ink"
      style={{ width: size, height: size, fontSize: size * 0.32 }}
    >
      {initials}
    </div>
  );
}
