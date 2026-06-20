import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/50 mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3">liiltech</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              متخصصون في أقفال الأبواب الذكية بالبصمة وكاميرات داش كام الاحترافية. منتجات أصلية مع خدمة تركيب متخصصة.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">الأقسام</h4>
            <div className="flex flex-col gap-2">
              <Link to="/category/smart-locks" className="text-sm text-muted-foreground hover:text-foreground transition-colors">أقفال ذكية بالبصمة</Link>
              <Link to="/category/keypad-locks" className="text-sm text-muted-foreground hover:text-foreground transition-colors">أقفال رمز وبطاقة</Link>
              <Link to="/category/dash-cams" className="text-sm text-muted-foreground hover:text-foreground transition-colors">داش كام أمامي</Link>
              <Link to="/category/dual-dash-cams" className="text-sm text-muted-foreground hover:text-foreground transition-colors">داش كام أمامي وخلفي</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm">خدمة العملاء</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <p>📍 الدفع عند الاستلام - الرياض</p>
              <p>🚚 شحن لجميع مناطق المملكة خلال يومين</p>
              <p>🔧 خدمة تركيب احترافية - 150 ر.س</p>
              <p>📞 واتساب: 0500000000</p>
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
