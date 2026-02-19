-- Fix product images with local image paths
UPDATE public.products SET image_url = '/products/outdoor-camera-4k.jpg' WHERE name = 'Outdoor Security Camera 4K';
UPDATE public.products SET image_url = '/products/indoor-ptz-camera.jpg' WHERE name = 'Indoor PTZ Camera WiFi';
UPDATE public.products SET image_url = '/products/solar-camera.jpg' WHERE name = 'Solar Security Camera';
UPDATE public.products SET image_url = '/products/smart-lock-fingerprint.jpg' WHERE name = 'Smart Fingerprint Lock';
UPDATE public.products SET image_url = '/products/smart-lock-wifi.jpg' WHERE name = 'WiFi Smart Lock';
UPDATE public.products SET image_url = '/products/motion-sensor.jpg' WHERE name = 'Smart Motion Sensor';
UPDATE public.products SET image_url = '/products/door-sensor.jpg' WHERE name = 'Door/Window Sensor';
UPDATE public.products SET image_url = '/products/gps-tracker-car.jpg' WHERE name = 'Car GPS Tracker';
UPDATE public.products SET image_url = '/products/mini-tracker.jpg' WHERE name = 'Mini Personal Tracker';
UPDATE public.products SET image_url = '/products/dash-cam-dual.jpg' WHERE name = 'Dual Dash Cam 4K';
UPDATE public.products SET image_url = '/products/dash-cam-mini.jpg' WHERE name = 'Mini Dash Cam WiFi';
