import { About } from "@/components/home/About";
import { Clients } from "@/components/home/Clients";
import { Cta } from "@/components/home/Cta";
import { Designs } from "@/components/home/Designs";
import { Hero } from "@/components/home/Hero";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { usePage } from "@/hooks/use-page";
import { useT } from "@/i18n";

export default function Home() {
  const t = useT();
  usePage({ title: t.meta.homeTitle, description: t.meta.homeDescription, path: "/" });

  return (
    <>
      <Hero />
      <Designs />
      <Process />
      <Services />
      <Clients />
      <About />
      <Cta marquee />
    </>
  );
}
