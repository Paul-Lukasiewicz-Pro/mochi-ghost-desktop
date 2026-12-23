/** Mochi's outline, for the sidebar and other one-colour spots. */
const MochiIcon = ({
  width,
  height,
  className = "",
}: {
  width?: number | string;
  height?: number | string;
  className?: string;
}) => (
  <svg
    width={width || 24}
    height={height || 24}
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M4 11a8 8 0 0 1 16 0v10q-2.67-3-5.33 0q-2.67-3-5.34 0q-2.66-3-5.33 0z" />
    <path d="M9.5 11v.01M14.5 11v.01" strokeWidth="2.6" />
  </svg>
);

export default MochiIcon;
