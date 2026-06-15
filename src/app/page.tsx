import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Service  from "@/components/Service";
import NewProducts from "@/components/NewProducts";
import Testimonial from "@/components/Testimonial";
import DealOfTheDay from "@/components/DealOfTheDay";
import BestSellers from "@/components/BestSellers";
import NewsLetter from "@/components/Newsletters";
import FAQ from "@/components/FAQ";
import Brands from "@/components/Brands";
import InstagramGallery from "@/components/InstagramGallery";
import PromoBanner from "@/components/PromoBanner";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
    <Hero />
<Categories />
<DealOfTheDay />
<Service />
<NewProducts />
<PromoBanner />
<BestSellers />
<Testimonial />
<NewsLetter />
<FAQ />
<Brands />
<Blog />
<InstagramGallery />
<Contact />  
    </main>
    
  );
}