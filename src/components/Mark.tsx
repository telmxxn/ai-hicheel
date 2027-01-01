export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#12694a" />
      <path d="M8 9h16v11.5H15L10.5 24v-3.5H8Z" fill="#fff" />
    </svg>
  );
}
