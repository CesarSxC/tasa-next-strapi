'use client'
import { useEffect } from "react";

export function Header() {
  useEffect(() =>{
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.9
    }
      
    const header = document.querySelector('#landing-header') as HTMLElement
    const listItems = document.querySelectorAll('#landing-header li')
    const menuBackDrop = document.querySelector("#menu-background") as HTMLElement
    const sections = document.querySelectorAll('.landing-section');

    if (!header) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const { isIntersecting } = entry

        if (isIntersecting) {
          const color = entry.target.getAttribute('data-header-color')
          header.style.color = color || 'white'
        }
      })
    }, observerOptions)
    sections.forEach(section => observer.observe(section));
    
    const handleMouseEnter = (event: Event) => {
      const target = event.target as HTMLElement;
      const { left, top, width, height } = target.getBoundingClientRect();
      menuBackDrop.style.setProperty("--left", `${left}px`);
      menuBackDrop.style.setProperty("--top", `${top}px`);
      menuBackDrop.style.setProperty("--width", `${width}px`);
      menuBackDrop.style.setProperty("--height", `${height}px`);
      menuBackDrop.style.opacity = "1";
      menuBackDrop.style.visibility = "visible";
    };

    const handleMouseLeave = () => {
      menuBackDrop.style.opacity = "0";
      menuBackDrop.style.visibility = "hidden";
    };

    listItems.forEach((item) => {
      item.addEventListener("mouseenter", handleMouseEnter);
      item.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      sections.forEach(section => observer.unobserve(section));
      listItems.forEach((item) => {
        item.removeEventListener("mouseenter", handleMouseEnter);
        item.removeEventListener("mouseleave", handleMouseLeave);
      });
  };
  },[])

  return (
    <header id="landing-header" className="fixed top-0 flex items-center w-full justify-between py-3 px-10 z-40 text-white">
      <div className="flex grow basis-0">
        <svg className="w-32 h-9 transition-colors duration-500">
          <use xlinkHref="/sprite.svg#tasa-logo-bn" />
        </svg>
      </div>
      <nav>
        <ul className="flex text-sm [&>li>a]:transition-colors [&>li>a]:duration-500 [&>li>a]:text-current [&>li>a]:inline-block [&>li>a]:font-medium [&>li>a]:px-4 [&>li>a]:py-2">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Productos y Servicios</a></li>
        <li><a href="#">Presencia Global</a></li>
        <li><a href="#">Sostenibilidad</a></li>
        <li><a href="#">Medios</a></li>
        </ul>
      </nav>
      <nav className="flex grow justify-end basis-0">
        <ul className="flex text-sm [&>li>a]:transition-colors [&>li>a]:duration-500 [&>li>a]:text-current [&>li>a]:inline-block [&>li>a]:font-medium [&>li>a]:px-4 [&>li>a]:py-2">
        <li><a href="#">Clientes</a></li>
        <li><a href="#">Noticias</a></li>
        </ul>
      </nav>

      <div id="menu-background" className={`absolute bg-black/5 backdrop-blur-lg rounded 
      translate-x-(--left) translate-y-(--top) 
      left-0 top-0 
      w-(--width) h-(--height)
      transition-all duration-300 ease-in-out opacity-0 -z-10 pointer-events-none`}></div>
    </header> 
  );
}
