export function PackageIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16.5 9.4a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
        <path d="M16.5 9.4 22 12l-5.5-2.6" />
        <path d="m7.5 9.4-5.5 2.6L7.5 12" />
        <path d="M12 22V12" />
        <path d="M12 22H3" />
        <path d="M21 22h-9" />
      </svg>
    )
  }
  