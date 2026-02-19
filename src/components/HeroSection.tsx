import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield } from "lucide-react";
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
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 px-4 py-1.5 text-xs mb-6">
            <Shield className="h-3.5 w-3.5" />
            حلول أمنية ذكية
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
            حماية ذكية
            <br />
            <span className="opacity-60">لحياة أذكى</span>
          </h1>
          <p className="text-base md:text-lg opacity-70 mb-8 max-w-md mx-auto leading-relaxed">
            كاميرات مراقبة، أقفال ذكية، حساسات حركة وأجهزة تتبع. كل ما تحتاجه لأمان منزلك وسيارتك.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
              <Link to="/category/security-cameras">
                تسوق الآن
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
