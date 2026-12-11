export default function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z" stroke="#00D4FF" strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 10L25 14V22L18 26L11 22V14L18 10Z" fill="rgba(0,212,255,0.08)" stroke="#8B5CF6" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="3.5" fill="#00FFA3" />
      <path
        d="M18 3V10M31 10.5L25 14M31 25.5L25 22M18 33V26M5 25.5L11 22M5 10.5L11 14"
        stroke="#00D4FF"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="2 2"
      />
    </svg>
  );
}
