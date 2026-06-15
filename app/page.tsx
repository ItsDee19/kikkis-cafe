import Loader from "@/components/sections/Loader";
import Nav from "@/components/sections/Nav";
import HeroSection from "@/components/hero/HeroSection";
import BrandStory from "@/components/sections/BrandStory";
import VegPromise from "@/components/sections/VegPromise";
import SignatureDishes from "@/components/sections/SignatureDishes";
import MenuExplorer from "@/components/sections/MenuExplorer";
import VibeGallery from "@/components/sections/VibeGallery";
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
        <MenuExplorer />
        <VibeGallery />
        <Reviews />
        <FindUs />
        <OrderOnline />
        <InstagramFeed />
      </main>
      <Footer />
    </>
  );
}
