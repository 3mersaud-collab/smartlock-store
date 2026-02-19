-- Insert categories
INSERT INTO public.categories (name, name_ar, slug, icon, display_order) VALUES
  ('Security Cameras', 'كاميرات مراقبة', 'security-cameras', 'Camera', 1),
  ('Smart Locks', 'أقفال ذكية', 'smart-locks', 'Lock', 2),
  ('Motion Sensors', 'حساسات حركية', 'motion-sensors', 'Radio', 3),
  ('GPS Trackers', 'أجهزة تتبع', 'gps-trackers', 'MapPin', 4),
  ('Dash Cams', 'داش كام', 'dash-cams', 'Video', 5)
ON CONFLICT (slug) DO NOTHING;

-- Insert products for Security Cameras
INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Outdoor Security Camera 4K',
  'كاميرا مراقبة خارجية 4K',
  'كاميرا مراقبة خارجية بدقة 4K مع رؤية ليلية ملونة وتنبيهات ذكية عبر التطبيق. مقاومة للماء والغبار IP66.',
  349,
  449,
  'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=600&fit=crop',
  id,
  true,
  1,
  ARRAY['دقة 4K فائقة الوضوح', 'رؤية ليلية ملونة حتى 30 متر', 'مقاومة للماء IP66', 'تنبيهات ذكية عبر التطبيق', 'تخزين سحابي مجاني']
FROM public.categories WHERE slug = 'security-cameras';

INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Indoor PTZ Camera WiFi',
  'كاميرا داخلية متحركة WiFi',
  'كاميرا داخلية متحركة 360 درجة بدقة 2K مع تتبع تلقائي للحركة وصوت ثنائي الاتجاه.',
  199,
  279,
  'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&h=600&fit=crop',
  id,
  true,
  2,
  ARRAY['دوران 360 درجة', 'دقة 2K عالية الوضوح', 'تتبع تلقائي للحركة', 'صوت ثنائي الاتجاه', 'متوافقة مع أليكسا وقوقل']
FROM public.categories WHERE slug = 'security-cameras';

INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Solar Security Camera',
  'كاميرا مراقبة بالطاقة الشمسية',
  'كاميرا مراقبة تعمل بالطاقة الشمسية بدون أسلاك مع بطارية تدوم 6 أشهر وتخزين سحابي.',
  429,
  549,
  'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&h=600&fit=crop',
  id,
  true,
  3,
  ARRAY['تعمل بالطاقة الشمسية', 'بدون أسلاك - تركيب سهل', 'بطارية تدوم 6 أشهر', 'دقة 2K', 'تنبيهات فورية']
FROM public.categories WHERE slug = 'security-cameras';

-- Insert products for Smart Locks
INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Smart Fingerprint Lock',
  'قفل ذكي بالبصمة',
  'قفل ذكي يعمل بالبصمة والرقم السري والبطاقة والمفتاح. يدعم حتى 100 بصمة مع سجل دخول.',
  599,
  799,
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop',
  id,
  true,
  1,
  ARRAY['فتح بالبصمة - أقل من ثانية', 'رقم سري + بطاقة + مفتاح', 'يدعم حتى 100 بصمة', 'سجل دخول وخروج', 'بطارية تدوم سنة كاملة']
FROM public.categories WHERE slug = 'smart-locks';

INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'WiFi Smart Lock',
  'قفل ذكي واي فاي',
  'قفل ذكي يتصل بالواي فاي للتحكم عن بعد عبر التطبيق. يمكنك فتح الباب من أي مكان في العالم.',
  749,
  899,
  'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600&h=600&fit=crop',
  id,
  true,
  2,
  ARRAY['تحكم عن بعد عبر التطبيق', 'اتصال واي فاي مباشر', 'فتح بالبصمة والرقم السري', 'مشاركة مفاتيح مؤقتة', 'إشعارات فورية عند الفتح']
FROM public.categories WHERE slug = 'smart-locks';

-- Insert products for Motion Sensors
INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Smart Motion Sensor',
  'حساس حركة ذكي',
  'حساس حركة ذكي يرسل تنبيهات فورية عند اكتشاف أي حركة. يعمل مع نظام المنزل الذكي.',
  89,
  129,
  'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&h=600&fit=crop',
  id,
  true,
  1,
  ARRAY['كشف حركة بزاوية 120 درجة', 'تنبيهات فورية عبر التطبيق', 'بطارية تدوم سنتين', 'متوافق مع أليكسا وقوقل', 'سهل التركيب بدون أسلاك']
FROM public.categories WHERE slug = 'motion-sensors';

INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Door/Window Sensor',
  'حساس أبواب ونوافذ',
  'حساس مغناطيسي للأبواب والنوافذ ينبهك فوراً عند فتحها. مثالي لأمان المنزل.',
  69,
  99,
  'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=600&fit=crop',
  id,
  true,
  2,
  ARRAY['تنبيه فوري عند الفتح', 'تركيب لاصق بدون حفر', 'بطارية تدوم 18 شهر', 'متوافق مع أنظمة المنزل الذكي', 'حجم صغير وأنيق']
FROM public.categories WHERE slug = 'motion-sensors';

-- Insert products for GPS Trackers
INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Car GPS Tracker',
  'جهاز تتبع للسيارات',
  'جهاز تتبع GPS للسيارات بتحديث لحظي للموقع مع تنبيهات السرعة والجيوفينس.',
  189,
  249,
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=600&fit=crop',
  id,
  true,
  1,
  ARRAY['تتبع لحظي عبر التطبيق', 'تنبيه تجاوز السرعة', 'سياج جغرافي افتراضي', 'سجل المسارات 90 يوم', 'مقاوم للماء']
FROM public.categories WHERE slug = 'gps-trackers';

INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Mini Personal Tracker',
  'جهاز تتبع شخصي صغير',
  'جهاز تتبع صغير الحجم مناسب للأطفال وكبار السن والحقائب مع زر طوارئ SOS.',
  149,
  199,
  'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&h=600&fit=crop',
  id,
  true,
  2,
  ARRAY['حجم صغير جداً', 'زر طوارئ SOS', 'تتبع لحظي', 'بطارية تدوم 7 أيام', 'مقاوم للماء والصدمات']
FROM public.categories WHERE slug = 'gps-trackers';

-- Insert products for Dash Cams
INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Dual Dash Cam 4K',
  'داش كام أمامية وخلفية 4K',
  'داش كام بكاميرتين أمامية 4K وخلفية 1080p مع شاشة 3 بوصة وتسجيل مستمر.',
  399,
  499,
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop',
  id,
  true,
  1,
  ARRAY['كاميرا أمامية 4K + خلفية 1080p', 'شاشة 3 بوصة IPS', 'تسجيل حلقي مستمر', 'مستشعر اصطدام - حفظ تلقائي', 'رؤية ليلية فائقة']
FROM public.categories WHERE slug = 'dash-cams';

INSERT INTO public.products (name, name_ar, description_ar, price, original_price, image_url, category_id, in_stock, display_order, features_ar)
SELECT 
  'Mini Dash Cam WiFi',
  'داش كام صغيرة واي فاي',
  'داش كام صغيرة الحجم بدقة 2K مع واي فاي لنقل الفيديو مباشرة للجوال.',
  249,
  329,
  'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600&h=600&fit=crop',
  id,
  true,
  2,
  ARRAY['حجم صغير وخفي', 'دقة 2K', 'واي فاي مدمج', 'نقل فوري للجوال', 'وضع الركن - تسجيل أثناء الإيقاف']
FROM public.categories WHERE slug = 'dash-cams';
