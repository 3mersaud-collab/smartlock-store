import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturesBar from "@/components/FeaturesBar";
import ProductCard from "@/components/ProductCard";

const Index = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const [catRes, prodRes] = await Promise.all([
        supabase.from("categories").select("*").order("display_order"),
        supabase.from("products").select("*, categories(slug)").order("display_order").limit(10),
      ]);
      if (catRes.data) setCategories(catRes.data);
      if (prodRes.data) setFeaturedProducts(prodRes.data);
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesBar />
        <CategoryGrid categories={categories} />
        
        {featuredProducts.length > 0 && (
          <section className="container pb-16">
            <h2 className="text-2xl font-bold text-center mb-10">منتجات مميزة</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {featuredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  name_ar={p.name_ar}
                  price={p.price}
                  original_price={p.original_price}
                  image_url={p.image_url}
                  category_slug={p.categories?.slug}
                />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
