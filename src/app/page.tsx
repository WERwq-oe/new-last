import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TemplateGallery from "@/components/TemplateGallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <TemplateGallery />
      <Footer />
    </main>
  );
}
