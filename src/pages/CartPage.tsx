import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

const CartPage = () => {
  const { items, updateQuantity, removeItem, total, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col" dir="rtl">
        <Navbar />
        <main className="flex-1 container py-20 text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
          <h1 className="text-2xl font-bold mb-2">السلة فارغة</h1>
          <p className="text-muted-foreground mb-6">لم تضف أي منتجات بعد</p>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/">تصفح المنتجات</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-2xl font-bold mb-8">سلة التسوق ({count})</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 rounded-xl border border-border">
                <div className="w-20 h-20 rounded-lg bg-secondary flex-shrink-0 overflow-hidden">
                  <img src={item.image_url} alt={item.name_ar} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = "/products/outdoor-camera-4k.jpg"; }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium line-clamp-2">{item.name_ar}</h3>
                  <p className="text-sm font-bold mt-1">{item.price} ر.س</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 rounded-md border border-border hover:bg-secondary">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 rounded-md border border-border hover:bg-secondary">
                      <Plus className="h-3 w-3" />
                    </button>
                    <button onClick={() => removeItem(item.id)} className="p-1 rounded-md text-destructive hover:bg-destructive/10 mr-auto">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border p-6 sticky top-20">
              <h3 className="font-semibold mb-4">ملخص الطلب</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">المجموع الفرعي</span>
                  <span>{total} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">الشحن</span>
                  <span className="text-success">مجاني</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between font-bold text-base">
                  <span>الإجمالي</span>
                  <span>{total} ر.س</span>
                </div>
              </div>
              <Button asChild className="w-full mt-6 rounded-full" size="lg">
                <Link to="/checkout">إتمام الطلب</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
