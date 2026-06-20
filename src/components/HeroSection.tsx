import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, Video, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="container py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="flex gap-3 justify-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-4 py-1.5 text-xs">
              <Fingerprint className="h-3.5 w-3.5" />
              أقفال بصمة
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-4 py-1.5 text-xs">
              <Lock className="h-3.5 w-3.5" />
              أقفال ذكية
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-4 py-1.5 text-xs">
              <Video className="h-3.5 w-3.5" />
              داش كام
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
            أمان منزلك وسيارتك
            <br />
            <span className="opacity-60">بتقنية ذكية</span>
          </h1>
          <p className="text-base md:text-lg opacity-70 mb-8 max-w-md mx-auto leading-relaxed">
            أقفال أبواب ذكية بالبصمة والرمز، وكاميرات داش كام احترافية. منتجات أصلية بأفضل الأسعار مع خدمة تركيب.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
              <Link to="/category/smart-locks">
                تسوق الأقفال
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/category/dash-cams">
                داش كام
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
