import Loader from "@/components/sections/Loader";
import Nav from "@/components/sections/Nav";
import HeroSection from "@/components/hero/HeroSection";
import BrandStory from "@/components/sections/BrandStory";
import VegPromise from "@/components/sections/VegPromise";
import SignatureDishes from "@/components/sections/SignatureDishes";
import VibeGallery from "@/components/sections/VibeGallery";
import KeywordMarquee from "@/components/sections/KeywordMarquee";
import Reviews from "@/components/sections/Reviews";
import FindUs from "@/components/sections/FindUs";
import OrderOnline from "@/components/sections/OrderOnline";
import InstagramFeed from "@/components/sections/InstagramFeed";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <HeroSection />
        <BrandStory />
        <VegPromise />
        <SignatureDishes />
        <VibeGallery />
        <KeywordMarquee />
        <Reviews />
        <FindUs />
        <OrderOnline />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  );
}
