import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Services | NovaVerse Esports",
  description: "Esports IP creation, brand activations, white-label production, media content, and competitive gaming services.",
};

const servicesData = [
  {
    number: "01",
    title: "CURATE IP'S",
    description: "We specialize in creating and nurturing unique esports intellectual properties that resonate with gaming audiences. Our team works closely with brands to develop compelling narratives, memorable tournaments, and engaging content series that build long-term value and fan loyalty.",
    bgImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800"
  },
  {
    number: "02",
    title: "BRAND ACTIVATION",
    description: "Transform your brand presence in the gaming space with our comprehensive activation services. We design and execute campaigns that authentically connect with esports communities, creating memorable experiences that drive engagement and brand loyalty.",
    bgImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800"
  },
  {
    number: "03",
    title: "WHITE LABEL PRODUCTION",
    description: "Our end-to-end production capabilities allow brands and organizations to host professional esports events without building internal teams. From broadcast production to tournament operations, we deliver seamless experiences under your brand identity.",
    bgImage: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800"
  },
  {
    number: "04",
    title: "MEDIA CONTENT PRODUCTION",
    description: "Our creative team produces high-quality content that captures the excitement of competitive gaming. From highlight reels and documentaries to social media content and live stream graphics, we create media that engages and grows your audience.",
    bgImage: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800"
  },
  {
    number: "05",
    title: "MEDIA RIGHTS",
    description: "Navigate the complex landscape of esports media rights with our expert guidance. We help secure broadcasting partnerships, negotiate licensing deals, and develop distribution strategies that maximize reach and revenue for your esports properties.",
    bgImage: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=800"
  }
];

export default function ServicesPage() {
  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-brand-primary selection:text-black">
      <Navbar />
      
      <section className="relative border-b border-white/5 bg-black/40 pt-[160px] pb-[80px]">
        <div className="container-base mx-auto max-w-[900px] text-center">
          <h1 className="mb-6 font-heading text-4xl font-black uppercase tracking-wider text-white md:text-6xl">Services</h1>
          <p className="text-lg font-light leading-relaxed text-white/72 md:text-xl">End-to-end esports solutions for brands, creators, teams, and communities.</p>
        </div>
      </section>

      <section className="section-padding bg-luxury-base">
        <div className="container-base">
          <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
            {servicesData.map((service) => (
              <article 
                key={service.number} 
                className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.3333%-16px)] relative overflow-hidden rounded-xl border border-brand-primary/20 bg-[#0B0F0D]"
              >
                <Image
                  src={service.bgImage}
                  alt={service.title}
                  fill
                  className="absolute inset-0 z-0 object-cover opacity-15"
                />
                <div className="relative z-10 p-6 flex flex-col h-full">
                  <span className="text-brand-primary font-heading font-black text-4xl mb-2">{service.number}</span>
                  <h2 className="text-white font-bold text-xl uppercase mb-3">{service.title}</h2>
                  <p className="text-gray-300 text-sm leading-relaxed">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
