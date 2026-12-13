export function Arrow({
  diagonal = false,
  className = "",
}: {
  diagonal?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`arrow ${className}`}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M7 25 25 7M7 7h18v18" : "M5 16h22M18 7l9 9-9 9"}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
export function ColumnMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`column-motif ${className}`}
      viewBox="0 0 320 360"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M38 320V42h236M62 320V66h212M86 320V90h188M110 320V114h164M134 320V138h140M18 338h280M5 355h305"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
