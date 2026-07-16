import { STRAPI_BASE_URL } from "@/lib/conexionStrapi";

export function SliderSection({data}: {readonly data: {
  heading?: string | null, subHeading?: string | null,
  headerColor?: string | null,
  link: { href: string, label: string},
  image: {url: string, alternativeText?: string},
}}) {

  if (!data) return null;
  const { heading, subHeading, link, headerColor } = data

  const imageUrl = data.image.url.startsWith('http')
    ? data.image.url
    : `${STRAPI_BASE_URL}${data.image.url}`;

  const themeColor = headerColor || "white";

  return (
    <section 
      className="landing-section bg-black h-screen w-full text-center relative overflow-hidden"
      data-header-color={themeColor}
    >
      <div className="flex flex-col h-full z-20 relative">
        <header>
          <h2 className="text-white pt-40 text-4xl font-medium">
            {heading}
          </h2>
          <p className="text-white text-xl underline">
            {subHeading}
          </p>
        </header>

        <footer className="flex flex-col grow justify-end pb-20">
          <div className="flex gap-x-4 mx-auto">
            <a
              className="text-white text-sm border-[3px] border-gray-main rounded px-12 py-2 bg-gray-main 
              hover:bg-gray-950 hover:border-white transition-colors"
              href="#"
            >
              Conoce más
            </a>
            <a
              className="text-white text-sm border-[3px] border-white rounded px-12 py-2 bg-white/5 backdrop-blur-xl
              hover:bg-black hover:text-white transition-colors"
              href={link?.href}
            >
              {link?.label}
            </a>
          </div>
        </footer>
      </div>
      
      <div className="absolute top-0 bottom-0 z-10 h-full w-full">
        <div className="absolute inset-0 bg-black/35"></div>
        <img
          height={1080}
          width={1920}
          src={imageUrl}
          alt={data.image.alternativeText || "Imagen de slider"}
          className="h-full w-full object-cover object-center"
        />
      </div>
    </section>
  );
}