import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Camera, Lock, Radio, MapPin, Video, Smartphone, Laptop, Fingerprint, Car } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Camera, Lock, Radio, MapPin, Video, Smartphone, Laptop, Fingerprint, Car
};

interface Category {
  id: string;
  name_ar: string;
  slug: string;
  icon?: string | null;
}

const CategoryGrid = ({ categories }: { categories: Category[] }) => {
  return (
    <section className="container py-16">
      <h2 className="text-2xl font-bold text-center mb-10">الأقسام</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {categories.map((cat, i) => {
          const Icon = iconMap[cat.icon || "Camera"] || Camera;
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/category/${cat.slug}`}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-secondary hover:bg-secondary/80 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-background">
                  <Icon className="h-6 w-6 text-foreground group-hover:text-accent transition-colors" />
                </div>
                <span className="text-sm font-medium text-center">{cat.name_ar}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryGrid;
