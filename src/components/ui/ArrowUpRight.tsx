// A drawn "up and right" arrow. Used instead of the ↗ character, because iPhones and some Android
// phones swap that character for a colourful emoji box. This is plain lines that take the text colour.
export default function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      width="0.85em"
      height="0.85em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="square"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d="M2.5 9.5L9.5 2.5M4 2.5h5.5V8" />
    </svg>
  );
}
