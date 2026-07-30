// Signature visual motif: a static ink blot / brush stroke.
// Reused (at different scales) across the site to tie the "Ink" in
// JarryInk back to a literal, recognizable mark.
// tone: "brand" (gradient fill), "cyan", or "light" (off-white, for use on dark/brand fills)
export default function InkMark({ className = "", tone = "brand" }) {
  const gradientId = "inkGradient";

  return (
    <svg
      className={className}
      viewBox="0 0 220 220"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {tone === "brand" && (
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0077B6" />
            <stop offset="55%" stopColor="#3F99C8" />
            <stop offset="100%" stopColor="#03045E" />
          </linearGradient>
        </defs>
      )}
      <path
        fill={
          tone === "brand"
            ? `url(#${gradientId})`
            : tone === "cyan"
            ? "var(--cyan)"
            : "var(--text)"
        }
        d="M110.5 6C130 6 138 26 137 46c-1 15 9 22 22 30 16 10 27 25 26 44-1 24-20 42-33 55-11 11-16 27-33 33-20 7-45 3-60-11-13-12-19-29-18-46 1-14 12-23 13-37 1-15-11-25-13-40C39 55 55 33 76 18 86 11 98 6 110.5 6Z"
      />
    </svg>
  );
}
