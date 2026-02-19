// Maps product names (English or Arabic) to local product images
const imageMap: Record<string, string> = {
  // Security Cameras
  "Outdoor Security Camera 4K": "/products/outdoor-camera-4k.jpg",
  "Indoor PTZ Camera WiFi": "/products/indoor-ptz-camera.jpg",
  "Solar Security Camera": "/products/solar-camera.jpg",
  "كاميرا مراقبة خارجية 4K": "/products/outdoor-camera-4k.jpg",
  "كاميرا مراقبة داخلية متحركة WiFi": "/products/indoor-ptz-camera.jpg",
  "كاميرا داخلية متحركة WiFi": "/products/indoor-ptz-camera.jpg",
  "كاميرا مراقبة بالطاقة الشمسية": "/products/solar-camera.jpg",
  "كاميرا مراقبة داخلية يوفي 2K": "/products/indoor-ptz-camera.jpg",
  "كاميرا مراقبة لاسلكية 4 ميجا بشريحة بيانات": "/products/outdoor-camera-4k.jpg",
  // Smart Locks
  "Smart Fingerprint Lock": "/products/smart-lock-fingerprint.jpg",
  "WiFi Smart Lock": "/products/smart-lock-wifi.jpg",
  "قفل ذكي بالبصمة": "/products/smart-lock-fingerprint.jpg",
  "قفل باب ذكي واي فاي": "/products/smart-lock-wifi.jpg",
  "قفل باب ذكي لوميف بصمة وواي فاي": "/products/smart-lock-wifi.jpg",
  // Motion Sensors
  "Smart Motion Sensor": "/products/motion-sensor.jpg",
  "Door/Window Sensor": "/products/door-sensor.jpg",
  "حساس حركة ذكي واي فاي": "/products/motion-sensor.jpg",
  "حساس حركة ذكي": "/products/motion-sensor.jpg",
  "حساس أبواب ونوافذ": "/products/door-sensor.jpg",
  "حساس حركة ذكي واي فاي SYOSI": "/products/motion-sensor.jpg",
  "حساس حركة سقفي 360 درجة": "/products/motion-sensor.jpg",
  // GPS Trackers
  "Car GPS Tracker": "/products/gps-tracker-car.jpg",
  "Mini Personal Tracker": "/products/mini-tracker.jpg",
  "جهاز تتبع مغناطيسي للسيارات": "/products/gps-tracker-car.jpg",
  "جهاز تتبع شخصي صغير": "/products/mini-tracker.jpg",
  "جهاز تتبع مغناطيسي TK905": "/products/gps-tracker-car.jpg",
  "جهاز تتبع صغير A8 مع تسجيل صوت": "/products/mini-tracker.jpg",
  // Dash Cams
  "Dual Dash Cam 4K": "/products/dash-cam-dual.jpg",
  "Mini Dash Cam WiFi": "/products/dash-cam-mini.jpg",
  "داش كام أمامية وخلفية 4K": "/products/dash-cam-dual.jpg",
  "داش كام صغيرة واي فاي": "/products/dash-cam-mini.jpg",
  "داش كام 70mai A510 قناتين": "/products/dash-cam-dual.jpg",
  "داش كام 70mai M310 بدقة 2K": "/products/dash-cam-mini.jpg",
  // Key Ezviz product
  "كي إيزفيز على الوجه": "/products/smart-lock-fingerprint.jpg",
};

// Category-based fallback images
const categoryFallbacks: Record<string, string> = {
  "security-cameras": "/products/outdoor-camera-4k.jpg",
  "smart-locks": "/products/smart-lock-fingerprint.jpg",
  "motion-sensors": "/products/motion-sensor.jpg",
  "gps-trackers": "/products/gps-tracker-car.jpg",
  "dash-cams": "/products/dash-cam-dual.jpg",
};

// Keyword-based fallback matching
const keywordMap: Array<{ keywords: string[]; image: string }> = [
  { keywords: ["كاميرا", "camera", "مراقبة"], image: "/products/outdoor-camera-4k.jpg" },
  { keywords: ["قفل", "lock", "بصمة"], image: "/products/smart-lock-fingerprint.jpg" },
  { keywords: ["حساس", "sensor", "حركة"], image: "/products/motion-sensor.jpg" },
  { keywords: ["تتبع", "tracker", "gps", "GPS"], image: "/products/gps-tracker-car.jpg" },
  { keywords: ["داش", "dash", "cam", "70mai"], image: "/products/dash-cam-dual.jpg" },
];

export function getProductImage(
  imageUrl: string | null | undefined,
  name?: string | null,
  nameAr?: string | null
): string {
  // If image_url is already a local path, use it
  if (imageUrl && imageUrl.startsWith("/products/")) {
    return imageUrl;
  }

  // Try to match by exact name
  if (name && imageMap[name]) return imageMap[name];
  if (nameAr && imageMap[nameAr]) return imageMap[nameAr];

  // Try keyword matching for Arabic name
  const searchText = `${name || ""} ${nameAr || ""}`.toLowerCase();
  for (const entry of keywordMap) {
    if (entry.keywords.some((kw) => searchText.includes(kw.toLowerCase()))) {
      return entry.image;
    }
  }

  // Default fallback
  return "/products/outdoor-camera-4k.jpg";
}

export function getCategoryFallbackImage(categorySlug: string): string {
  return categoryFallbacks[categorySlug] || "/products/outdoor-camera-4k.jpg";
}
