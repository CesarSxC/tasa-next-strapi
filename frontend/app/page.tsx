import { Header } from "@/sections/Header";
import { getHomePage } from "@/lib/conexionStrapi";
import { Hero2 } from "@/sections/Hero2";
import { SliderSection } from "@/components/SliderSection";

export async function generateMetadata() {
  const strapiData = await getHomePage()
  return {
    title: strapiData?.title,
    description: strapiData?.description,
  }
}

export default async function Home() {
  const strapiData = await getHomePage()
  const sections = strapiData?.sections || []
  const heroData = sections[0]; 
  const slidersData = sections.slice(1);
  return (
    <>
    <Header/>
    
    <main className="snap-y snap-mandatory relative w-full h-screen overflow-auto scroll-smooth">
        <div className="snap-center">
          <Hero2 data={heroData}/>
        </div>
      {slidersData.map((slider) => (
          <div key={slider.id} className="snap-center">
            <SliderSection data={slider} />
          </div>
        ))}
    </main>    
    </>
  );
}
