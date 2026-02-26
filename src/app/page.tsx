import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import Gallery from "@/components/Gallery";
import ConnectWithUs from "@/components/ConnectWithUs";
import GoogleReviews from "@/components/GoogleReviews";
import WhyChooseUs from "@/components/WhyChooseUs";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyButtons from "@/components/StickyButtons";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Gallery />
        <ConnectWithUs />
        <GoogleReviews />
        <WhyChooseUs />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <StickyButtons />
    </>
  );
}
