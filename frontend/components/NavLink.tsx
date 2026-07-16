interface NavLinkProps {
  text: string;
  href: string;
}

export function NavLink({ text, href}: NavLinkProps) {
  return (
    <a href={href} 
    className=" text-sm font-medium text-gray-800 hover:text-primary hover:scale-105 transition-transform">{text}</a>
  );
}
