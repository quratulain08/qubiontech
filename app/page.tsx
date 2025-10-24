import { HeroSection } from "./components/home/HeroSection";
import { OurServices } from "./components/home/OurServices";
import { Products } from "./components/home/Products";
import { Testimonial } from "./components/home/Testimonial";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <OurServices />
      <Products />
      <Testimonial />
    </div>
  );
}
