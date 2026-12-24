export default function Gamepad({ cssClassName }: { cssClassName?: string }) {
  return (
    <>
      <svg
        className={cssClassName ? cssClassName : ""}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7.5 6h9a4 4 0 0 1 3.9 3.1l1.3 7a2.5 2.5 0 0 1-4.2 2.2L15 16H9l-2.5 2.3a2.5 2.5 0 0 1-4.2-2.2l1.3-7A4 4 0 0 1 7.5 6Z" />
        <path d="M7.5 9v5M5 11.5h5" />
        <circle cx="16" cy="10" r=".6" fill="currentColor" stroke="none" />
        <circle cx="18" cy="13" r=".6" fill="currentColor" stroke="none" />
      </svg>
    </>
  );
}
