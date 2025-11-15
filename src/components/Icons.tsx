export const BackgroundGridIcon = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      stroke="#ffffff"
      fill="currentColor"
      stroke-width="2"
      viewBox="0 0 24 24"
      stroke-linecap="round"
      stroke-linejoin="round"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M4 8l4 -4"></path>
      <path d="M14 4l-10 10"></path>
      <path d="M4 20l16 -16"></path>
      <path d="M20 10l-10 10"></path>
      <path d="M20 16l-4 4"></path>
    </svg>
  );
};
