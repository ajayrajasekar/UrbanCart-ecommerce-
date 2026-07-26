const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const Coupon = require("./models/Coupon");

dotenv.config();
connectDB();

const coupons = [
  { code: "WELCOME10", discountType: "percentage", discountValue: 10, minOrderValue: 500, maxDiscount: 500 },
  { code: "FLAT200", discountType: "flat", discountValue: 200, minOrderValue: 1500 },
  { code: "MEGA25", discountType: "percentage", discountValue: 25, minOrderValue: 3000, maxDiscount: 1500 },
];

const CLOTHING_SIZES = ["S", "M", "L", "XL", "XXL"];

// Helper to build a standard size-stock array for clothing/footwear items
const buildSizes = (baseStock) =>
  CLOTHING_SIZES.map((label, i) => ({
    label,
    stock: Math.max(2, baseStock - i * 2),
  }));

const clothing = [
  { name: "Classic Cotton T-Shirt", description: "Soft, breathable cotton t-shirt for everyday wear.", price: 499, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { name: "Denim Jacket", description: "Classic denim jacket with a modern regular fit.", price: 1799, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500" },
  { name: "Slim Fit Chinos", description: "Everyday chino trousers with a tapered slim fit.", price: 1299, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500" },
  { name: "Hooded Sweatshirt", description: "Fleece-lined hoodie, perfect for cool evenings.", price: 1099, brand: "SprintX", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
  { name: "Formal Cotton Shirt", description: "Crisp, wrinkle-resistant shirt for office wear.", price: 899, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500" },
  { name: "Graphic Print Tee", description: "Bold graphic print tee, 100% combed cotton.", price: 599, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500" },
  { name: "Bomber Jacket", description: "Water-resistant bomber jacket with ribbed cuffs.", price: 2199, brand: "SprintX", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500" },
  { name: "Casual Polo Shirt", description: "Breathable pique polo shirt for a smart-casual look.", price: 799, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500" },
  { name: "Winter Puffer Jacket", description: "Insulated puffer jacket to keep you warm in winter.", price: 2999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500" },
  { name: "Track Pants", description: "Stretch-fit track pants ideal for workouts.", price: 899, brand: "SprintX", image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500" },
  { name: "Linen Casual Shirt", description: "Lightweight linen shirt, breathable for summer.", price: 999, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500" },
  { name: "Oversized Sweater", description: "Cozy knit oversized sweater for layering.", price: 1399, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=500" },
  { name: "Cargo Shorts", description: "Multi-pocket cargo shorts for everyday utility.", price: 799, brand: "SprintX", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500" },
  { name: "Full Sleeve Henley", description: "Ribbed henley tee with button placket detail.", price: 699, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500" },
  { name: "Quilted Vest Jacket", description: "Sleeveless quilted vest for light layering.", price: 1499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" },
  { name: "Corduroy Overshirt", description: "Ribbed corduroy overshirt, great for layering in autumn.", price: 1599, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1591213954196-2d0ba0e1a4d0?w=500" },
  { name: "Striped Rugby Shirt", description: "Classic striped rugby shirt with ribbed collar.", price: 899, brand: "SprintX", image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=500" },
  { name: "Cotton Pajama Set", description: "Soft cotton pajama set for a relaxed night's sleep.", price: 999, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1621570072049-d1c7ecacfab1?w=500" },
  { name: "Windbreaker Jacket", description: "Lightweight windbreaker with packable hood.", price: 1699, brand: "SprintX", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500" },
  { name: "Flannel Check Shirt", description: "Brushed flannel shirt with classic check pattern.", price: 999, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1608228885942-df7229dd3aab?w=500" },
];

const footwear = [
  { name: "Running Sneakers", description: "Lightweight sneakers built for daily runs and workouts.", price: 2999, brand: "SprintX", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { name: "Classic Canvas Shoes", description: "Everyday canvas sneakers with a durable rubber sole.", price: 1499, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
  { name: "Leather Formal Shoes", description: "Genuine leather formal shoes for office and events.", price: 2799, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=500" },
  { name: "Trail Hiking Boots", description: "Waterproof hiking boots with ankle support.", price: 3499, brand: "SprintX", image: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=500" },
  { name: "Slip-On Loafers", description: "Comfortable everyday loafers, easy slip-on design.", price: 1899, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500" },
  { name: "High-Top Sneakers", description: "Retro-style high-top sneakers with cushioned sole.", price: 2399, brand: "SprintX", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500" },
  { name: "Sports Sandals", description: "Adjustable strap sandals built for outdoor comfort.", price: 999, brand: "SprintX", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500" },
  { name: "Suede Chelsea Boots", description: "Premium suede Chelsea boots with elastic side panel.", price: 3199, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500" },
  { name: "Lightweight Training Shoes", description: "Breathable mesh training shoes for the gym.", price: 2199, brand: "SprintX", image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=500" },
  { name: "Flip Flops", description: "Everyday comfort flip flops with soft footbed.", price: 399, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=500" },
  { name: "Basketball Shoes", description: "High-ankle basketball shoes with impact cushioning.", price: 3799, brand: "SprintX", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500" },
  { name: "Espadrille Sneakers", description: "Jute-sole espadrille sneakers for a casual summer look.", price: 1699, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500" },
  { name: "Waterproof Rain Boots", description: "Rubber rain boots to keep your feet dry.", price: 1299, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1544966503-7ba0cb3f1478?w=500" },
  { name: "Formal Oxford Shoes", description: "Classic Oxford shoes with a polished leather finish.", price: 2999, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500" },
  { name: "Running Socks Sneakers Combo", description: "Sneakers bundled with two pairs of running socks.", price: 2599, brand: "SprintX", image: "https://images.unsplash.com/photo-1465479423260-c4afc24172c6?w=500" },
  { name: "Wedge Sneakers", description: "Hidden wedge sneakers for extra height and comfort.", price: 2299, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=500" },
  { name: "Slide Sandals", description: "Cushioned slide sandals, perfect for post-workout recovery.", price: 799, brand: "SprintX", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500" },
  { name: "Derby Formal Shoes", description: "Classic derby shoes with open lacing and leather sole.", price: 2699, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1614253429340-98120bd6d753?w=500" },
  { name: "Knit Sock Sneakers", description: "Breathable knit-upper sneakers with sock-like fit.", price: 2099, brand: "SprintX", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500" },
  { name: "Desert Chukka Boots", description: "Suede chukka boots with crepe rubber sole.", price: 2899, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1638247025967-b4e6b301e6c8?w=500" },
];

const electronics = [
  { name: "Wireless Headphones", description: "Noise-cancelling over-ear headphones with 30hr battery life.", price: 3499, brand: "SoundWave", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { name: "Bluetooth Speaker", description: "Portable waterproof speaker with deep bass.", price: 1999, brand: "SoundWave", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
  { name: "27-inch 4K Monitor", description: "Ultra HD monitor with HDR support for work and gaming.", price: 18999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" },
  { name: "Mechanical Keyboard", description: "RGB backlit mechanical keyboard with tactile switches.", price: 3299, brand: "TechPulse", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
  { name: "Wireless Mouse", description: "Ergonomic wireless mouse with silent clicks.", price: 899, brand: "TechPulse", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" },
  { name: "Portable SSD 1TB", description: "High-speed external SSD for fast file transfers.", price: 6499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b122?w=500" },
  { name: "Action Camera 4K", description: "Waterproof action camera with image stabilization.", price: 8999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500" },
  { name: "Home Theater Soundbar", description: "5.1 channel soundbar with wireless subwoofer.", price: 12999, brand: "SoundWave", image: "https://images.unsplash.com/photo-1519558260268-cde7e03a0152?w=500" },
  { name: "Laptop Cooling Pad", description: "Dual-fan cooling pad with adjustable height.", price: 1299, brand: "TechPulse", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
  { name: "Webcam Full HD", description: "1080p webcam with built-in noise-reducing mic.", price: 1799, brand: "TechPulse", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" },
  { name: "Gaming Headset", description: "Surround sound gaming headset with detachable mic.", price: 2799, brand: "SoundWave", image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=500" },
  { name: "Power Bank 20000mAh", description: "Fast-charging power bank with dual USB output.", price: 1599, brand: "TechPulse", image: "https://images.unsplash.com/photo-1609692814858-f7cd2f0afa4f?w=500" },
  { name: "Smart LED TV 43-inch", description: "Full HD smart TV with built-in streaming apps.", price: 21999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500" },
  { name: "Bluetooth Earbuds", description: "True wireless earbuds with charging case.", price: 2299, brand: "SoundWave", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500" },
  { name: "USB-C Hub Adapter", description: "7-in-1 USB-C hub with HDMI and card reader.", price: 1499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1619427343423-4a52c2dabcb3?w=500" },
  { name: "Noise-Cancelling Earplugs", description: "Active noise-cancelling in-ear buds for focus.", price: 1899, brand: "SoundWave", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500" },
  { name: "Graphics Tablet", description: "Pressure-sensitive drawing tablet for digital artists.", price: 5499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=500" },
  { name: "Wireless Charging Pad", description: "15W fast wireless charger compatible with most phones.", price: 999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1591290619762-c6b7cd0c1e5f?w=500" },
  { name: "Studio Microphone", description: "USB condenser microphone for podcasts and streaming.", price: 4299, brand: "SoundWave", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500" },
  { name: "Portable Bluetooth Turntable", description: "Vinyl turntable with built-in Bluetooth streaming.", price: 7499, brand: "SoundWave", image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=500" },
];

const gadgets = [
  { name: "Smart Watch", description: "Fitness tracking smartwatch with heart rate monitor.", price: 4999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
  { name: "Smart Home Hub", description: "Voice-controlled hub to manage all your smart devices.", price: 5999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500" },
  { name: "Fitness Band", description: "Slim fitness band with sleep and step tracking.", price: 1999, brand: "SprintX", image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd6d0?w=500" },
  { name: "Smart Plug", description: "Wi-Fi smart plug with app and voice control.", price: 799, brand: "TechPulse", image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=500" },
  { name: "Drone with Camera", description: "Foldable drone with 1080p live camera feed.", price: 8999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1508614999368-9260051292e5?w=500" },
  { name: "Smart Doorbell Camera", description: "Wi-Fi video doorbell with motion alerts.", price: 4499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500" },
  { name: "Portable Projector", description: "Mini projector with built-in speaker, ideal for movie nights.", price: 7999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500" },
  { name: "Electric Toothbrush", description: "Smart electric toothbrush with pressure sensor.", price: 1799, brand: "TechPulse", image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500" },
  { name: "Smart Ring Tracker", description: "Discreet ring for continuous health monitoring.", price: 6999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=500" },
  { name: "Mini Robot Vacuum", description: "Compact robot vacuum with automatic docking.", price: 9999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1600861195091-690c92f1d2cf?w=500" },
  { name: "Smart LED Bulb Pack", description: "Color-changing smart bulbs, pack of 2, app-controlled.", price: 1299, brand: "TechPulse", image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500" },
  { name: "Digital Kitchen Scale", description: "Precision digital scale with smart app sync.", price: 899, brand: "TechPulse", image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=500" },
  { name: "Smart Luggage Tracker", description: "Bluetooth luggage tag for real-time location tracking.", price: 1499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=500" },
  { name: "Handheld Game Console", description: "Retro-style handheld console with 500+ built-in games.", price: 3499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500" },
  { name: "Smart Water Bottle", description: "Bottle with hydration reminders and temperature display.", price: 1599, brand: "TechPulse", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
  { name: "Smart Glasses", description: "Audio smart glasses with open-ear speakers.", price: 8999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1546587348-d12660c30c50?w=500" },
  { name: "Portable Blood Pressure Monitor", description: "Compact digital BP monitor with app sync.", price: 2499, brand: "TechPulse", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=500" },
  { name: "Smart Pet Feeder", description: "Automatic pet feeder with scheduled feeding via app.", price: 4999, brand: "TechPulse", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500" },
  { name: "Mini Handheld Fan", description: "Rechargeable pocket fan with 3-speed settings.", price: 599, brand: "TechPulse", image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=500" },
  { name: "Smart Alarm Clock", description: "Sunrise-simulation alarm clock with ambient sounds.", price: 2199, brand: "TechPulse", image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500" },
];

const accessories = [
  { name: "Leather Backpack", description: "Durable leather backpack with laptop compartment.", price: 2199, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { name: "Aviator Sunglasses", description: "UV-protected aviator sunglasses with metal frame.", price: 999, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
  { name: "Leather Wallet", description: "Slim genuine leather wallet with card slots.", price: 799, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500" },
  { name: "Analog Wrist Watch", description: "Minimalist analog watch with genuine leather strap.", price: 2499, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" },
  { name: "Canvas Duffel Bag", description: "Spacious canvas duffel bag for travel and gym.", price: 1699, brand: "SprintX", image: "https://images.unsplash.com/photo-1547949003-9792a18a2645?w=500" },
  { name: "Woven Leather Belt", description: "Reversible woven leather belt with metal buckle.", price: 699, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1553704571-c9179e28d8fe?w=500" },
  { name: "Baseball Cap", description: "Adjustable cotton baseball cap, one size fits all.", price: 499, brand: "SprintX", image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?w=500" },
  { name: "Laptop Sleeve", description: "Padded laptop sleeve with water-resistant exterior.", price: 899, brand: "TechPulse", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
  { name: "Silk Neck Tie", description: "Premium silk tie for formal occasions.", price: 799, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=500" },
  { name: "Woolen Scarf", description: "Soft woolen scarf to keep you warm in winter.", price: 599, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500" },
  { name: "Travel Duffel Trolley Bag", description: "Wheeled duffel bag with telescopic handle.", price: 2999, brand: "SprintX", image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=500" },
  { name: "Leather Card Holder", description: "Compact card holder with RFID protection.", price: 599, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1614179689702-355944cd0918?w=500" },
  { name: "Fashion Tote Bag", description: "Spacious canvas tote bag for daily essentials.", price: 999, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500" },
  { name: "Beaded Bracelet Set", description: "Set of 3 beaded bracelets, unisex design.", price: 499, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500" },
  { name: "Winter Gloves", description: "Touchscreen-compatible thermal winter gloves.", price: 699, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1607772990847-1af9ee565f34?w=500" },
  { name: "Silk Pocket Square", description: "Patterned silk pocket square for suits and blazers.", price: 399, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=500" },
  { name: "Crossbody Sling Bag", description: "Compact crossbody sling bag for daily commutes.", price: 1299, brand: "SprintX", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500" },
  { name: "Polarized Wayfarer Sunglasses", description: "Polarized wayfarer sunglasses with UV400 protection.", price: 1099, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=500" },
  { name: "Leather Keychain", description: "Handcrafted leather keychain with metal ring.", price: 299, brand: "UrbanBasics", image: "https://images.unsplash.com/photo-1614179689702-355944cd0918?w=500" },
  { name: "Digital Sports Watch", description: "Rugged digital sports watch with stopwatch and backlight.", price: 1399, brand: "SprintX", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" },
];

const buildProducts = () => {
  const random = (min, max) => Math.round((Math.random() * (max - min) + min) * 10) / 10;
  const stockOf = () => Math.floor(Math.random() * 40) + 10;

  const withMeta = (list, category, hasSizes) =>
    list.map((item) => {
      const stock = stockOf();
      return {
        ...item,
        category,
        stock,
        rating: random(3.5, 5),
        numReviews: Math.floor(Math.random() * 80) + 5,
        hasSizes,
        sizes: hasSizes ? buildSizes(stock) : [],
      };
    });

  return [
    ...withMeta(clothing, "Clothing", true),
    ...withMeta(footwear, "Footwear", true),
    ...withMeta(electronics, "Electronics", false),
    ...withMeta(gadgets, "Gadgets", false),
    ...withMeta(accessories, "Accessories", false),
  ];
};

const importData = async () => {
  try {
    const products = buildProducts();
    await Product.deleteMany();
    await Product.insertMany(products);

    await Coupon.deleteMany();
    await Coupon.insertMany(coupons);

    console.log(`Sample data imported successfully! (${products.length} products across 5 categories)`);
    console.log(`Sample coupons loaded: ${coupons.map((c) => c.code).join(", ")}`);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
