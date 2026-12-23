const NAME = "Mochi Ghost";

/** The wordmark, as text so it stays sharp and follows the theme. */
const MochiTextLogo = ({ className = "" }: { className?: string }) => (
  <span
    className={`font-display leading-none font-bold tracking-tight whitespace-nowrap text-text ${className}`}
  >
    {NAME}
  </span>
);

export default MochiTextLogo;
