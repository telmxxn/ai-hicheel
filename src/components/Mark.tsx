export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#1d7a4b" />
      <path d="M6 16.5C6 14 12 9 16 8c4 1 10 6 10 8.5V24H6Z" fill="#fff" />
      <path d="M6 16.5h20" stroke="#ffc93c" strokeWidth="2.5" />
      <path d="M13.5 24v-5h5v5Z" fill="#e2572b" />
    </svg>
  );
}
