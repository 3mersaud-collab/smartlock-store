import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/lib/cart";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const CheckoutPage = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "الرياض",
    address: "",
    payment: "cod" as "cod" | "bank_transfer",
  });

  const cities = ["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام", "الخبر", "الطائف", "تبوك", "بريدة", "حائل", "أبها", "خميس مشيط", "نجران", "جازان", "ينبع"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    setLoading(true);
    
    const paymentMethod = "bank_transfer";
    
    const { error } = await supabase.from("orders").insert({
      customer_name: form.name,
      customer_phone: form.phone,
      customer_city: form.city,
      customer_address: form.address,
      payment_method: paymentMethod,
      items: items.map((i) => ({ id: i.id, name: i.name_ar, price: i.price, quantity: i.quantity })),
      total,
    });

    setLoading(false);

    if (error) {
      toast({ title: "خطأ", description: "حدث خطأ أثناء إرسال الطلب", variant: "destructive" });
      return;
    }

    clearCart();
    toast({ title: "تم الطلب بنجاح! ✅", description: "سنتواصل معك قريباً لتأكيد الطلب" });
    navigate("/");
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const isRiyadh = form.city === "الرياض";

  return (
    <div className="min-h-screen flex flex-col" dir="rtl">
      <Navbar />
      <main className="flex-1 container py-8">
        <h1 className="text-2xl font-bold mb-8">إتمام الطلب</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-border p-6 space-y-4">
              <h2 className="font-semibold">بيانات التوصيل</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">الاسم الكامل</Label>
                  <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="محمد أحمد" />
                </div>
                <div>
                  <Label htmlFor="phone">رقم الجوال</Label>
                  <Input id="phone" required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="05XXXXXXXX" dir="ltr" />
                </div>
              </div>
              <div>
                <Label htmlFor="city">المدينة</Label>
                <select
                  id="city"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                >
                  {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <Label htmlFor="address">العنوان التفصيلي</Label>
                <Input id="address" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="الحي، الشارع، رقم المبنى" />
              </div>
            </div>

            <div className="rounded-xl border border-border p-6">
              <h2 className="font-semibold mb-3">طريقة الدفع</h2>
              <div className="rounded-lg bg-secondary p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🏦</span>
                  <div>
                    <p className="text-sm font-medium">تحويل بنكي (دفع مقدم)</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      بناءً على سياسة المتجر، يتم تنفيذ الطلبات بعد استلام التحويل البنكي لضمان حجز المنتج من المورد.
                    </p>
                  </div>
                </div>
                <div className="p-3 bg-background rounded border border-border text-xs space-y-1">
                  <p><strong>خطوات الدفع:</strong></p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>أكد طلبك الآن بالضغط على الزر أدناه.</li>
                    <li>سيتم التواصل معك عبر الواتساب لتزويدك ببيانات الحساب.</li>
                    <li>بعد التحويل، سنقوم بشراء المنتج وشحنه لعنوانك فوراً.</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border p-6 sticky top-20">
              <h3 className="font-semibold mb-4">ملخص الطلب</h3>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground line-clamp-1">{item.name_ar} × {item.quantity}</span>
                    <span>{item.price * item.quantity} ر.س</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-bold">
                <span>الإجمالي</span>
                <span>{total} ر.س</span>
              </div>
              <Button type="submit" className="w-full mt-6 rounded-full" size="lg" disabled={loading}>
                {loading ? "جاري الإرسال..." : "تأكيد الطلب"}
              </Button>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
