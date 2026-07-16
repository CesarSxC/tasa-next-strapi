import { STRAPI_BASE_URL } from "@/lib/conexionStrapi";

export function Hero2({data}: {readonly data: {
  heading: string,
  subHeading: string,
  headerColor?: string | null,
  link: { href: string, label: string},
  image: {url: string, alternativeText: string}
}}){

  if (!data) return null
  const { heading, subHeading, link, headerColor } = data
  const imageVideoUrl = data.image?.url.startsWith('http')
  ? data.image.url
  : `${STRAPI_BASE_URL}${data.image?.url}`

  const themeColor = headerColor || "white";

    return (
      <section className="landing-section bg-black h-screen w-full text-center relative overflow-hidden"
      data-header-color={themeColor}>
        <div className="flex flex-col h-full z-30 relative">
          <header>
            <h2 className="text-white pt-40 text-4xl font-medium">{heading}</h2>
            <p className="text-white text-base">{subHeading}</p>
          </header>

          <footer className="flex flex-col grow justify-end pb-20">
            <div>
              <a className="text-white font-sm border-[3px] border-white rounded px-12 py-2 bg-white/5 backdrop-blur-xl
              hover:bg-white hover:text-black transition-colors " href={link?.href}>{link?.label}</a>
            </div>
          </footer>
        </div>
        <div className="absolute top-0 bottom-0 z-10 h-full w-full">
          <div className="absolute inset-0 bg-black/10"></div>        
          <video slot="background" className="object-center object-cover h-full w-full" autoPlay muted loop src={imageVideoUrl}></video>
        </div>
      </section>
  );
}
