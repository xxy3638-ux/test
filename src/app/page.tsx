import { About } from "@/components/About";
import { CallToAction } from "@/components/CallToAction";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { Services } from "@/components/Services";
import styles from "@/components/site.module.css";

export default function Home() {
  return (
    <div className={styles.site}>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <ProjectCarousel />
        <Process />
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
