-- Add new categories
INSERT INTO categories (id, name, name_ar, slug, display_order, icon) VALUES
('cat-smartphones', 'Smartphones & Tablets', 'الجوالات والتابلت', 'smartphones', 1, 'Smartphone'),
('cat-laptops', 'Laptops', 'أجهزة اللابتوب', 'laptops', 2, 'Laptop');

-- Apple Smartphones (10 products)
INSERT INTO products (category_id, name, name_ar, price, original_price, image_url, display_order) VALUES
('cat-smartphones', 'iPhone 17 Pro Max 256GB Cosmic Orange', 'آيفون 17 برو ماكس 256 جيجابايت برتقالي كوزميك', 5499, 5499, 'https://f.nooncdn.com/p/N70211545V_1.jpg', 1),
('cat-smartphones', 'iPhone 17 Pro Max 256GB Silver', 'آيفون 17 برو ماكس 256 جيجابايت فضي', 5499, 5499, 'https://f.nooncdn.com/p/N70211544V_1.jpg', 2),
('cat-smartphones', 'iPhone 17 Pro Max 256GB Deep Blue', 'آيفون 17 برو ماكس 256 جيجابايت أزرق داكن', 5499, 5499, 'https://f.nooncdn.com/p/N70211546V_1.jpg', 3),
('cat-smartphones', 'iPhone 16 Pro Max 256GB Desert Titanium', 'آيفون 16 برو ماكس 256 جيجابايت تيتانيوم صحراوي', 4699, 4699, 'https://f.nooncdn.com/p/N70014761V_1.jpg', 4),
('cat-smartphones', 'iPhone 16 128GB Black', 'آيفون 16 ذاكرة 128 جيجابايت أسود', 3399, 3399, 'https://f.nooncdn.com/p/N70014741V_1.jpg', 5),
('cat-smartphones', 'iPhone 15 128GB Blue', 'آيفون 15 ذاكرة 128 جيجابايت أزرق', 2699, 2699, 'https://f.nooncdn.com/p/N53433555V_1.jpg', 6),
('cat-smartphones', 'iPhone 14 128GB Midnight', 'آيفون 14 ذاكرة 128 جيجابايت ميدنايت', 2199, 2199, 'https://f.nooncdn.com/p/N53347113V_1.jpg', 7),
('cat-smartphones', 'iPhone 13 128GB Starlight', 'آيفون 13 ذاكرة 128 جيجابايت ستارلايت', 1899, 1899, 'https://f.nooncdn.com/p/N50840187V_1.jpg', 8),
('cat-smartphones', 'iPhone 15 Pro 128GB Natural Titanium', 'آيفون 15 برو 128 جيجابايت تيتانيوم طبيعي', 3899, 3899, 'https://f.nooncdn.com/p/N53433581V_1.jpg', 9),
('cat-smartphones', 'iPhone 16 Plus 128GB Pink', 'آيفون 16 بلس 128 جيجابايت وردي', 3799, 3799, 'https://f.nooncdn.com/p/N70014751V_1.jpg', 10);

-- Samsung Smartphones (10 products)
INSERT INTO products (category_id, name, name_ar, price, original_price, image_url, display_order) VALUES
('cat-smartphones', 'Galaxy S25 Ultra 256GB Titanium Black', 'جالاكسي S25 ألترا 256 جيجابايت تيتانيوم أسود', 4999, 4999, 'https://f.nooncdn.com/p/N70140491V_1.jpg', 11),
('cat-smartphones', 'Galaxy A16 128GB Gray', 'جالاكسي A16 ذاكرة 128 جيجابايت رمادي', 599, 599, 'https://f.nooncdn.com/p/N70126886V_1.jpg', 12),
('cat-smartphones', 'Galaxy S24 Ultra 256GB Titanium Gray', 'جالاكسي S24 ألترا 256 جيجابايت تيتانيوم رمادي', 3699, 3699, 'https://f.nooncdn.com/p/N60341561V_1.jpg', 13),
('cat-smartphones', 'Galaxy A55 5G 128GB Awesome Navy', 'جالاكسي A55 الجيل الخامس 128 جيجابايت كحلي', 1199, 1199, 'https://f.nooncdn.com/p/N70008451V_1.jpg', 14),
('cat-smartphones', 'Galaxy A35 5G 128GB Awesome Iceblue', 'جالاكسي A35 الجيل الخامس 128 جيجابايت أزرق ثلجي', 899, 899, 'https://f.nooncdn.com/p/N70008441V_1.jpg', 15),
('cat-smartphones', 'Galaxy S23 FE 128GB Graphite', 'جالاكسي S23 FE ذاكرة 128 جيجابايت جرافيت', 1599, 1599, 'https://f.nooncdn.com/p/N53443361V_1.jpg', 16),
('cat-smartphones', 'Galaxy Z Fold6 256GB Silver Shadow', 'جالاكسي Z فولد 6 ذاكرة 256 جيجابايت فضي شادو', 5899, 5899, 'https://f.nooncdn.com/p/N70011581V_1.jpg', 17),
('cat-smartphones', 'Galaxy Z Flip6 256GB Blue', 'جالاكسي Z فليب 6 ذاكرة 256 جيجابايت أزرق', 3499, 3499, 'https://f.nooncdn.com/p/N70011571V_1.jpg', 18),
('cat-smartphones', 'Galaxy A05 64GB Black', 'جالاكسي A05 ذاكرة 64 جيجابايت أسود', 349, 349, 'https://f.nooncdn.com/p/N53441861V_1.jpg', 19),
('cat-smartphones', 'Galaxy A15 128GB Blue Black', 'جالاكسي A15 ذاكرة 128 جيجابايت أزرق أسود', 499, 499, 'https://f.nooncdn.com/p/N70003561V_1.jpg', 20);

-- Honor Smartphones (10 products)
INSERT INTO products (category_id, name, name_ar, price, original_price, image_url, display_order) VALUES
('cat-smartphones', 'Honor X9c 256GB Titanium Black', 'أونر X9c ذاكرة 256 جيجابايت تيتانيوم أسود', 1299, 1299, 'https://f.nooncdn.com/p/N70125881V_1.jpg', 21),
('cat-smartphones', 'Honor 200 Pro 512GB Ocean Cyan', 'أونر 200 برو 512 جيجابايت أزرق أوشن', 2199, 2199, 'https://f.nooncdn.com/p/N70010561V_1.jpg', 22),
('cat-smartphones', 'Honor 90 5G 256GB Emerald Green', 'أونر 90 الجيل الخامس 256 جيجابايت أخضر زمردي', 1399, 1399, 'https://f.nooncdn.com/p/N53403561V_1.jpg', 23),
('cat-smartphones', 'Honor X8b 256GB Glamorous Green', 'أونر X8b ذاكرة 256 جيجابايت أخضر جذاب', 799, 799, 'https://f.nooncdn.com/p/N70003581V_1.jpg', 24),
('cat-smartphones', 'Honor X7b 128GB Flowing Silver', 'أونر X7b ذاكرة 128 جيجابايت فضي', 599, 599, 'https://f.nooncdn.com/p/N70003571V_1.jpg', 25),
('cat-smartphones', 'Honor Magic6 Pro 512GB Black', 'أونر ماجيك 6 برو 512 جيجابايت أسود', 3299, 3299, 'https://f.nooncdn.com/p/N70007561V_1.jpg', 26),
('cat-smartphones', 'Honor Magic V3 512GB Green', 'أونر ماجيك V3 ذاكرة 512 جيجابايت أخضر', 5999, 5999, 'https://f.nooncdn.com/p/N70013561V_1.jpg', 27),
('cat-smartphones', 'Honor 200 Lite 256GB Starry Blue', 'أونر 200 لايت 256 جيجابايت أزرق ستاري', 899, 899, 'https://f.nooncdn.com/p/N70009561V_1.jpg', 28),
('cat-smartphones', 'Honor X6a 128GB Cyan Lake', 'أونر X6a ذاكرة 128 جيجابايت أزرق بحيري', 399, 399, 'https://f.nooncdn.com/p/N53413561V_1.jpg', 29),
('cat-smartphones', 'Honor 70 5G 128GB Crystal Silver', 'أونر 70 الجيل الخامس 128 جيجابايت فضي كريستالي', 1099, 1099, 'https://f.nooncdn.com/p/N53353561V_1.jpg', 30);

-- Laptops (Dell, Huawei, HP, Asus - 5 each, Price + 150)
INSERT INTO products (category_id, name, name_ar, price, original_price, image_url, display_order) VALUES
('cat-laptops', 'Dell Vostro 3530 Core i7 16GB 512GB', 'ديل فوسترو 3530 معالج i7 رام 16 جيجا', 3049, 2899, 'https://f.nooncdn.com/p/N60001561V_1.jpg', 31),
('cat-laptops', 'Dell Inspiron 15 3520 Core i5 8GB 512GB', 'ديل إنسبايرون 15 معالج i5 رام 8 جيجا', 2049, 1899, 'https://f.nooncdn.com/p/N53381561V_1.jpg', 32),
('cat-laptops', 'Dell G15 5530 Core i7 RTX 4060', 'ديل G15 للألعاب معالج i7 كرت RTX 4060', 4749, 4599, 'https://f.nooncdn.com/p/N53421561V_1.jpg', 33),
('cat-laptops', 'Dell Latitude 3540 Core i5 8GB 256GB', 'ديل لاتيتود 3540 معالج i5 رام 8 جيجا', 2649, 2499, 'https://f.nooncdn.com/p/N60002561V_1.jpg', 34),
('cat-laptops', 'Dell XPS 13 9315 Core i7 16GB 512GB', 'ديل XPS 13 معالج i7 رام 16 جيجا', 5449, 5299, 'https://f.nooncdn.com/p/N53371561V_1.jpg', 35),
('cat-laptops', 'Huawei MateBook D16 Core i5 16GB 512GB', 'هواوي ميت بوك D16 معالج i5 رام 16 جيجا', 2749, 2599, 'https://f.nooncdn.com/p/N70004561V_1.jpg', 36),
('cat-laptops', 'Huawei MateBook D14 Core i5 8GB 512GB', 'هواوي ميت بوك D14 معالج i5 رام 8 جيجا', 2349, 2199, 'https://f.nooncdn.com/p/N53404561V_1.jpg', 37),
('cat-laptops', 'Huawei MateBook X Pro Core i7 16GB 1TB', 'هواوي ميت بوك X برو معالج i7 رام 16 جيجا', 6649, 6499, 'https://f.nooncdn.com/p/N53394561V_1.jpg', 38),
('cat-laptops', 'Huawei MateBook 14 Core i7 16GB 512GB', 'هواوي ميت بوك 14 معالج i7 رام 16 جيجا', 3649, 3499, 'https://f.nooncdn.com/p/N53414561V_1.jpg', 39),
('cat-laptops', 'Huawei MateBook E 2-in-1 Core i5 8GB 256GB', 'هواوي ميت بوك E متحول معالج i5 رام 8 جيجا', 3149, 2999, 'https://f.nooncdn.com/p/N53384561V_1.jpg', 40),
('cat-laptops', 'HP Laptop 15 Core i5 8GB 512GB', 'اتش بي لابتوب 15 معالج i5 رام 8 جيجا', 2149, 1999, 'https://f.nooncdn.com/p/N53361561V_1.jpg', 41),
('cat-laptops', 'HP Victus Gaming Core i7 RTX 4050', 'اتش بي فيكتوس للألعاب معالج i7 كرت RTX 4050', 4049, 3899, 'https://f.nooncdn.com/p/N53431561V_1.jpg', 42),
('cat-laptops', 'HP Pavilion x360 Core i5 8GB 512GB', 'اتش بي بافيليون x360 معالج i5 رام 8 جيجا', 2849, 2699, 'https://f.nooncdn.com/p/N53371561V_1.jpg', 43),
('cat-laptops', 'HP Envy x360 Core i7 16GB 512GB', 'اتش بي انفي x360 معالج i7 رام 16 جيجا', 4449, 4299, 'https://f.nooncdn.com/p/N53381561V_1.jpg', 44),
('cat-laptops', 'HP ProBook 450 G10 Core i5 8GB 512GB', 'اتش بي برو بوك 450 G10 معالج i5 رام 8 جيجا', 2949, 2799, 'https://f.nooncdn.com/p/N60003561V_1.jpg', 45),
('cat-laptops', 'Asus Vivobook 15 Core i5 8GB 512GB', 'اسوس فيفوبوك 15 معالج i5 رام 8 جيجا', 1949, 1799, 'https://f.nooncdn.com/p/N53351561V_1.jpg', 46),
('cat-laptops', 'Asus TUF Gaming F15 Core i7 RTX 4060', 'اسوس TUF للألعاب معالج i7 كرت RTX 4060', 4349, 4199, 'https://f.nooncdn.com/p/N53441561V_1.jpg', 47),
('cat-laptops', 'Asus Zenbook 14 OLED Core i7 16GB 1TB', 'اسوس زينبوك 14 معالج i7 رام 16 جيجا', 4849, 4699, 'https://f.nooncdn.com/p/N53361561V_1.jpg', 48),
('cat-laptops', 'Asus ROG Strix G16 Core i9 RTX 4070', 'اسوس ROG للألعاب معالج i9 كرت RTX 4070', 8149, 7999, 'https://f.nooncdn.com/p/N53451561V_1.jpg', 49),
('cat-laptops', 'Asus ExpertBook B1 Core i5 8GB 512GB', 'اسوس اكسبيرت بوك B1 معالج i5 رام 8 جيجا', 2449, 2299, 'https://f.nooncdn.com/p/N60004561V_1.jpg', 50);

-- Update security products prices (Price + 150)
UPDATE products SET price = price + 150 WHERE category_id IN (SELECT id FROM categories WHERE slug IN ('security-cameras', 'smart-locks', 'sensors', 'gps-trackers', 'dash-cams'));
