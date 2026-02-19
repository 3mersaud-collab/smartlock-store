import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pencil, Trash2, Plus, LogOut, Package, ShoppingCart } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const AdminDashboard = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editProduct, setEditProduct] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name_ar: "", price: "", original_price: "", image_url: "", description_ar: "", category_id: "", in_stock: true, name: "",
  });

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { navigate("/admin"); return; }
    const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", session.user.id).eq("role", "admin").single();
    if (!role) { navigate("/admin"); return; }
  };

  const fetchData = async () => {
    const [prodRes, orderRes, catRes] = await Promise.all([
      supabase.from("products").select("*, categories(name_ar)").order("created_at", { ascending: false }),
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("categories").select("*").order("display_order"),
    ]);
    if (prodRes.data) setProducts(prodRes.data);
    if (orderRes.data) setOrders(orderRes.data);
    if (catRes.data) setCategories(catRes.data);
    setLoading(false);
  };

  const openEdit = (p: any) => {
    setEditProduct(p);
    setForm({
      name_ar: p.name_ar, price: String(p.price), original_price: String(p.original_price || ""),
      image_url: p.image_url || "", description_ar: p.description_ar || "", category_id: p.category_id,
      in_stock: p.in_stock, name: p.name || "",
    });
    setDialogOpen(true);
  };

  const openNew = () => {
    setEditProduct(null);
    setForm({ name_ar: "", price: "", original_price: "", image_url: "", description_ar: "", category_id: categories[0]?.id || "", in_stock: true, name: "" });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      name: form.name || form.name_ar,
      name_ar: form.name_ar,
      price: Number(form.price),
      original_price: form.original_price ? Number(form.original_price) : null,
      image_url: form.image_url || null,
      description_ar: form.description_ar || null,
      category_id: form.category_id,
      in_stock: form.in_stock,
    };

    if (editProduct) {
      const { error } = await supabase.from("products").update(payload).eq("id", editProduct.id);
      if (error) { toast({ title: "خطأ", description: error.message, variant: "destructive" }); return; }
      toast({ title: "تم التحديث" });
    } else {
      const { error } = await supabase.from("products").insert(payload);
      if (error) { toast({ title: "خطأ", description: error.message, variant: "destructive" }); return; }
      toast({ title: "تمت الإضافة" });
    }
    setDialogOpen(false);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    await supabase.from("products").delete().eq("id", id);
    toast({ title: "تم الحذف" });
    fetchData();
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    toast({ title: "تم التحديث" });
    fetchData();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin");
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-blue-100 text-blue-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
  };

  const statusLabels: Record<string, string> = {
    pending: "قيد الانتظار",
    confirmed: "مؤكد",
    shipped: "تم الشحن",
    delivered: "تم التوصيل",
    cancelled: "ملغي",
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center" dir="rtl"><p className="text-muted-foreground">جاري التحميل...</p></div>;

  return (
    <div className="min-h-screen bg-secondary/30" dir="rtl">
      <header className="border-b border-border bg-background">
        <div className="container flex h-14 items-center justify-between">
          <h1 className="font-bold">liiltech - لوحة التحكم</h1>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 ml-1" /> خروج
          </Button>
        </div>
      </header>

      <div className="container py-6">
        <Tabs defaultValue="products">
          <TabsList className="mb-6">
            <TabsTrigger value="products" className="gap-1"><Package className="h-3.5 w-3.5" /> المنتجات ({products.length})</TabsTrigger>
            <TabsTrigger value="orders" className="gap-1"><ShoppingCart className="h-3.5 w-3.5" /> الطلبات ({orders.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">المنتجات</h2>
              <Button size="sm" onClick={openNew}><Plus className="h-3.5 w-3.5 ml-1" /> إضافة منتج</Button>
            </div>
            <div className="rounded-xl border border-border bg-background overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-secondary text-muted-foreground">
                    <tr>
                      <th className="text-right p-3">المنتج</th>
                      <th className="text-right p-3">القسم</th>
                      <th className="text-right p-3">السعر</th>
                      <th className="text-right p-3">الحالة</th>
                      <th className="text-right p-3">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-t border-border">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-secondary overflow-hidden flex-shrink-0">
                              {p.image_url && <img src={p.image_url} alt="" className="w-full h-full object-contain p-1" />}
                            </div>
                            <span className="line-clamp-1">{p.name_ar}</span>
                          </div>
                        </td>
                        <td className="p-3 text-muted-foreground">{p.categories?.name_ar}</td>
                        <td className="p-3 font-medium">{p.price} ر.س</td>
                        <td className="p-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${p.in_stock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                            {p.in_stock ? "متوفر" : "نفذ"}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm" onClick={() => openEdit(p)}><Pencil className="h-3.5 w-3.5" /></Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDelete(p.id)}><Trash2 className="h-3.5 w-3.5 text-destructive" /></Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <h2 className="text-lg font-semibold mb-4">الطلبات</h2>
            <div className="space-y-4">
              {orders.map((o) => (
                <div key={o.id} className="rounded-xl border border-border bg-background p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <p className="font-medium">{o.customer_name}</p>
                      <p className="text-sm text-muted-foreground">{o.customer_phone} • {o.customer_city}</p>
                      <p className="text-xs text-muted-foreground mt-1">{o.customer_address}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-bold">{o.total} ر.س</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${statusColors[o.status]}`}>
                        {statusLabels[o.status]}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">
                    {Array.isArray(o.items) && (o.items as any[]).map((item: any, i: number) => (
                      <span key={i}>{item.name} × {item.quantity} | </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <select
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                    >
                      <option value="pending">قيد الانتظار</option>
                      <option value="confirmed">مؤكد</option>
                      <option value="shipped">تم الشحن</option>
                      <option value="delivered">تم التوصيل</option>
                      <option value="cancelled">ملغي</option>
                    </select>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-2">{new Date(o.created_at).toLocaleString("ar-SA")}</p>
                </div>
              ))}
              {orders.length === 0 && <p className="text-center text-muted-foreground py-10">لا يوجد طلبات بعد</p>}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Product Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle>{editProduct ? "تعديل المنتج" : "إضافة منتج جديد"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>اسم المنتج (عربي)</Label>
              <Input value={form.name_ar} onChange={(e) => setForm({ ...form, name_ar: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>السعر</Label>
                <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} dir="ltr" />
              </div>
              <div>
                <Label>السعر الأصلي</Label>
                <Input type="number" value={form.original_price} onChange={(e) => setForm({ ...form, original_price: e.target.value })} dir="ltr" />
              </div>
            </div>
            <div>
              <Label>رابط الصورة</Label>
              <Input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} dir="ltr" />
            </div>
            <div>
              <Label>القسم</Label>
              <select className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name_ar}</option>)}
              </select>
            </div>
            <div>
              <Label>الوصف</Label>
              <textarea className="w-full min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.description_ar} onChange={(e) => setForm({ ...form, description_ar: e.target.value })} />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="stock" checked={form.in_stock} onChange={(e) => setForm({ ...form, in_stock: e.target.checked })} />
              <Label htmlFor="stock">متوفر</Label>
            </div>
            <Button onClick={handleSave} className="w-full">{editProduct ? "حفظ التعديلات" : "إضافة المنتج"}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;
