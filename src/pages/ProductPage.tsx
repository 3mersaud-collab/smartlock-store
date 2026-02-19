import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { ShoppingBag, ChevronLeft, Check } from "lucide-react";
import { motion } from "framer-motion";
import { getProductImage } from "@/lib/productImages";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [category, setCategory] = useState<any>(null);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("products").select("*, categories(*)").eq("id", id).single();
      if (data) {
        setProduct(data);
        setCategory(data.categories);
      }
    };
    fetch();
  }, [id]);

  const handleAdd = () => {
    if (!product) return;
    addItem({ id: product.id, name_ar: product.name_ar, price: product.price, image_url: getProductImage(product.image_url, product.name, product.name_ar) });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product) return <div className="min-h-screen" dir="rtl"><Navbar /><div className="container py-20 text-center text-muted-foreground">جاري التحميل...</div></div>;

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Navbar />
      <main className="flex-1">
        <div className="container py-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link to="/" className="hover:text-foreground transition-colors">الرئيسية</Link>
            <ChevronLeft className="h-3 w-3" />
            {category && (
              <>
                <Link to={`/category/${category.slug}`} className="hover:text-foreground transition-colors">{category.name_ar}</Link>
                <ChevronLeft className="h-3 w-3" />
              </>
            )}
            <span className="text-foreground line-clamp-1">{product.name_ar}</span>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square rounded-2xl bg-secondary overflow-hidden"
            >
              <img
                src={getProductImage(product.image_url, product.name, product.name_ar)}
                alt={product.name_ar}
                className="h-full w-full object-cover p-4"
                onError={(e) => { (e.target as HTMLImageElement).src = "/products/outdoor-camera-4k.jpg"; }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <h1 className="text-2xl md:text-3xl font-bold mb-4 leading-snug">{product.name_ar}</h1>
              
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold">{product.price} ر.س</span>
                {product.original_price && product.original_price > product.price && (
                  <span className="text-lg text-muted-foreground line-through">{product.original_price} ر.س</span>
                )}
              </div>

              {product.description_ar && (
                <p className="text-muted-foreground mb-6 leading-relaxed">{product.description_ar}</p>
              )}

              {product.features_ar && product.features_ar.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold mb-3">المميزات</h3>
                  <ul className="space-y-2">
                    {product.features_ar.map((f: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="h-3.5 w-3.5 text-success flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Installation service for locks */}
              {category?.slug === "smart-locks" && (
                <div className="rounded-xl bg-secondary p-4 mb-6">
                  <p className="text-sm font-medium">🔧 خدمة تركيب متاحة - 150 ر.س</p>
                  <p className="text-xs text-muted-foreground mt-1">تركيب احترافي بواسطة فني متخصص</p>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <Button size="lg" onClick={handleAdd} className="rounded-full">
                  {added ? (
                    <><Check className="h-4 w-4 ml-2" /> تمت الإضافة</>
                  ) : (
                    <><ShoppingBag className="h-4 w-4 ml-2" /> أضف للسلة</>
                  )}
                </Button>
              </div>

              <div className="mt-8 space-y-2 text-xs text-muted-foreground">
                <p>📍 الدفع عند الاستلام - داخل الرياض</p>
                <p>🚚 شحن سريع لجميع مناطق المملكة خلال يومين</p>
                <p>💳 الدفع قبل الشحن لخارج الرياض</p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductPage;
