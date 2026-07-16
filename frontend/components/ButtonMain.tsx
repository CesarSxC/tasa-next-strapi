interface ButtonMainProps {
  href: string;
  label: string;
}

export function ButtonMain({label, href}: ButtonMainProps) {
  return (
  <a href={href}>
    <button className="rounded-md text-sm font-bold px-4 py-2 bg-primary text-white cursor-pointer hover:scale-105 transition
    outline-none hover:bg-primary/90">
      <span>{label}</span>
    </button>
  </a>
  );
}
