import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { ChevronLeft } from "lucide-react";

const CategoryPage = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const { data: cat } = await supabase.from("categories").select("*").eq("slug", slug).single();
      if (cat) {
        setCategory(cat);
        const { data: prods } = await supabase.from("products").select("*").eq("category_id", cat.id).order("display_order");
        if (prods) setProducts(prods);
      }
    };
    fetch();
  }, [slug]);

  if (!category) return <div className="min-h-screen" dir="rtl"><Navbar /><div className="container py-20 text-center text-muted-foreground">جاري التحميل...</div></div>;

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Navbar />
      <main className="flex-1">
        <div className="container py-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">الرئيسية</Link>
            <ChevronLeft className="h-3 w-3" />
            <span className="text-foreground">{category.name_ar}</span>
          </div>
          <h1 className="text-3xl font-bold mb-8">{category.name_ar}</h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} id={p.id} name={p.name} name_ar={p.name_ar} price={p.price} original_price={p.original_price} image_url={p.image_url} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
