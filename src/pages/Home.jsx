import {SidebarCategory} from "../components/SidebarCategory";
import {HeroBanner} from "../components/HeroBanner";
import {FlashSales} from "../components/FlashSales";
import {CategorySlider} from "../components/CategorySlider";
import { BestSellers } from "../components/BestSellers";
import { PromoBanner } from "../components/PromoBanner";
import { ExploreProduct } from "../components/ExploreProduct";
import { NewArrival } from "../components/NewArrival";
import { ServiceHighlights } from "../components/ServiceHighlights";


export const Home = () => {
    return (
    <div className="px-4 md:px-16 py-6 space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row gap-4">
        <SidebarCategory />
        <HeroBanner />
      </div>

      {/* Flash Sales */}
      <FlashSales />

      {/* Browse by Category */}
      <CategorySlider />
      <BestSellers />
      <PromoBanner />
      <ExploreProduct />
      <NewArrival />
      <ServiceHighlights />
    </div>
  );
};


