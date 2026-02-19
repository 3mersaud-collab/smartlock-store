import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/50 mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3">liiltech</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              حلول أمنية ذكية لحماية منزلك وسيارتك. منتجات مختارة بعناية مع ضمان الجودة.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">الأقسام</h4>
            <div className="flex flex-col gap-2">
              <Link to="/category/security-cameras" className="text-sm text-muted-foreground hover:text-foreground transition-colors">كاميرات مراقبة</Link>
              <Link to="/category/smart-locks" className="text-sm text-muted-foreground hover:text-foreground transition-colors">أقفال ذكية</Link>
              <Link to="/category/motion-sensors" className="text-sm text-muted-foreground hover:text-foreground transition-colors">حساسات حركية</Link>
              <Link to="/category/gps-trackers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">أجهزة تتبع</Link>
              <Link to="/category/dash-cams" className="text-sm text-muted-foreground hover:text-foreground transition-colors">داش كام</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">خدمة العملاء</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <p>📍 الدفع عند الاستلام - الرياض</p>
              <p>🚚 شحن لجميع مناطق المملكة خلال يومين</p>
              <p>🔧 خدمة تركيب الأقفال - 150 ريال</p>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6 text-center text-xs text-muted-foreground">
          {"© "}{new Date().getFullYear()}{" liiltech. جميع الحقوق محفوظة."}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
