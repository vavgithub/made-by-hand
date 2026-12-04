type BotanicalProps = {
  className?: string;
  light?: boolean;
};

export default function Botanical({
  className = "",
  light = false,
}: BotanicalProps) {
  const stroke = light ? "#F7F4EF" : "#461123";

  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M92 248c-2-48-6-78-18-118" stroke={stroke} strokeWidth="0.7" />
      <path d="M74 168c-22-4-40 6-52 22" stroke={stroke} strokeWidth="0.6" />
      <path d="M78 142c20-8 42-2 56 14" stroke={stroke} strokeWidth="0.6" />
      <path d="M70 196c16 8 28 6 40-2" stroke={stroke} strokeWidth="0.6" />
      <path
        d="M74 130c-6-18-2-32 10-40 4 14 2 28-10 40Z"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path
        d="M86 92c8-16 22-22 34-18-8 10-18 16-34 18Z"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path
        d="M78 96c-14-8-20-22-16-34 12 6 18 18 16 34Z"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path
        d="M80 100c2-20 8-34 8-48"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <circle cx="88" cy="48" r="5" stroke={stroke} strokeWidth="0.6" />
      <path
        d="M88 48c10-14 24-16 32-8-12 2-22 6-32 8Z"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path
        d="M88 48C76 34 60 34 54 42c12 2 22 6 34 6Z"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path
        d="M88 48c12 6 18 18 16 30-8-8-14-18-16-30Z"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path
        d="M88 48c-12 8-16 20-12 32 6-10 12-20 12-32Z"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path d="M128 156c8-22 10-40 4-58" stroke={stroke} strokeWidth="0.6" />
      <circle cx="130" cy="92" r="3.5" stroke={stroke} strokeWidth="0.6" />
      <path
        d="M130 92c8-8 16-8 20-2-8 2-14 4-20 2Z"
        stroke={stroke}
        strokeWidth="0.55"
      />
      <path
        d="M130 92c-8-6-14-4-16 2 6 0 12 0 16-2Z"
        stroke={stroke}
        strokeWidth="0.55"
      />
    </svg>
  );
}
