import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { getProductImage } from "@/lib/productImages";

interface ProductCardProps {
  id: string;
  name_ar: string;
  name?: string;
  price: number;
  original_price?: number | null;
  image_url?: string | null;
  category_slug?: string;
}

const ProductCard = ({ id, name_ar, name, price, original_price, image_url, category_slug }: ProductCardProps) => {
  const { addItem } = useCart();
  const [imgError, setImgError] = useState(false);

  const resolvedImage = getProductImage(image_url, name, name_ar);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <Link to={`/product/${id}`} className="block">
        <div className="aspect-square overflow-hidden rounded-2xl bg-secondary mb-3">
          <img
            src={imgError ? "/products/outdoor-camera-4k.jpg" : resolvedImage}
            alt={name_ar}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        </div>
      </Link>
      <div className="space-y-1.5">
        <Link to={`/product/${id}`}>
          <h3 className="text-sm font-medium leading-snug line-clamp-2 group-hover:text-accent transition-colors">
            {name_ar}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-base font-bold">{price} ر.س</span>
          {original_price && original_price > price && (
            <span className="text-xs text-muted-foreground line-through">{original_price} ر.س</span>
          )}
        </div>
        <Button
          size="sm"
          variant="outline"
          className="w-full mt-2 text-xs h-9"
          onClick={(e) => {
            e.preventDefault();
            addItem({ id, name_ar, price, image_url: resolvedImage });
          }}
        >
          <ShoppingBag className="h-3.5 w-3.5 ml-1.5" />
          {"أضف للسلة"}
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
