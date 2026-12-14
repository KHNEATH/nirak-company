import Link from "next/link";

interface MoreSquareButtonProps {
  href?: string;
  onClick?: () => void;
  label: string;
  expanded?: boolean;
}

export function MoreSquareButton({
  href,
  onClick,
  label,
  expanded = false,
}: MoreSquareButtonProps) {
  const sharedClass =
    "group w-12 h-12 bg-dohwa-more-bg hover:bg-dohwa-ink text-white inline-flex items-center justify-center transition-colors duration-300 cursor-pointer shrink-0";

  const icon = (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={`w-5 h-5 transition-transform duration-300 ${
        expanded ? "rotate-45" : "group-hover:rotate-90"
      }`}
    >
      <path strokeLinecap="square" d="M10 4v12M4 10h12" />
    </svg>
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className={sharedClass}>
        {icon}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={expanded}
      className={sharedClass}
    >
      {icon}
    </button>
  );
}
