import { Truck, CreditCard, Wrench, ShieldCheck } from "lucide-react";

const features = [
  { icon: CreditCard, title: "دفع عند الاستلام", desc: "داخل الرياض" },
  { icon: Truck, title: "شحن سريع", desc: "جميع المناطق خلال يومين" },
  { icon: Wrench, title: "تركيب متخصص", desc: "تركيب الأقفال والداش كام 150 ر.س" },
  { icon: ShieldCheck, title: "ضمان الجودة", desc: "منتجات أصلية مضمونة" },
];

const FeaturesBar = () => {
  return (
    <section className="border-y border-border bg-secondary/30">
      <div className="container py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-background">
                <f.icon className="h-4 w-4 text-foreground" />
              </div>
              <div>
                <h4 className="text-sm font-semibold">{f.title}</h4>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesBar;
