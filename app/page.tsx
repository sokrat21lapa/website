import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Approach } from "@/components/Approach";
import { Experience } from "@/components/Experience";
import { Toolkit } from "@/components/Toolkit";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Approach />
        <Experience />
        <Toolkit />
      </main>
      <Contact />
    </>
  );
}
