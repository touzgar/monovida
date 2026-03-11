import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import MarqueeStrip from "@/components/marquee-strip";
import ProductsGrid from "@/components/products-grid";
import Editorial from "@/components/editorial";
import Philosophy from "@/components/philosophy";
import Bestsellers from "@/components/bestsellers";
import Testimonials from "@/components/testimonials";
import Newsletter from "@/components/newsletter";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <ProductsGrid />
      <Editorial />
      <Philosophy />
      <Bestsellers />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
