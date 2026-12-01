import type { FetchOptions, Product, ProductCategory } from "@/types/product";

export const CATEGORIES: ProductCategory[] = [
  "Keyboards",
  "Mice",
  "Audio",
  "Chargers & Cables",
  "Storage",
  "Accessories",
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Mechanical Gaming Keyboard RGB",
    brand: "RanTech Pro",
    category: "Keyboards",
    price: 2499,
    originalPrice: 2999,
    image: "/images/products/mechanical-keyboard.jpg",
    rating: 4.8,
    reviewCount: 214,
    stock: 18,
    tag: "Sale",
    description:
      "Full-size mechanical keyboard with hot-swappable red switches, per-key RGB lighting and a detachable USB-C cable. Built for both gaming and long typing sessions.",
    specs: [
      { label: "Switch Type", value: "Linear Red (hot-swappable)" },
      { label: "Layout", value: "Full-size, 104 keys" },
      { label: "Connection", value: "USB-C wired" },
      { label: "Lighting", value: "Per-key RGB" },
    ],
  },
  {
    id: "2",
    name: "Wireless Compact Keyboard",
    brand: "RanTech",
    category: "Keyboards",
    price: 1299,
    image: "/images/products/wireless-keyboard.jpg",
    rating: 4.5,
    reviewCount: 98,
    stock: 25,
    tag: "New",
    description:
      "Slim 75% wireless keyboard that pairs with up to three devices over Bluetooth or a 2.4GHz receiver. Quiet keys for the office and home.",
    specs: [
      { label: "Layout", value: "75%, 84 keys" },
      { label: "Connection", value: "Bluetooth 5.1 / 2.4GHz" },
      { label: "Battery", value: "Up to 6 months (2x AAA)" },
      { label: "Multi-device", value: "3 devices" },
    ],
  },
  {
    id: "3",
    name: "Ergonomic Wireless Mouse",
    brand: "RanTech",
    category: "Mice",
    price: 899,
    image: "/images/products/ergonomic-mouse.jpg",
    rating: 4.6,
    reviewCount: 156,
    stock: 40,
    tag: "Best Seller",
    description:
      "Contoured right-hand mouse with a thumb rest that reduces wrist strain. Silent clicks and an adjustable DPI button for work and browsing.",
    specs: [
      { label: "DPI", value: "800 / 1200 / 1600 / 2400" },
      { label: "Connection", value: "2.4GHz USB receiver" },
      { label: "Buttons", value: "6 programmable" },
      { label: "Battery", value: "Rechargeable, 70 hours" },
    ],
  },
  {
    id: "4",
    name: "Pro Gaming Mouse 16K DPI",
    brand: "RanTech Pro",
    category: "Mice",
    price: 1599,
    originalPrice: 1899,
    image: "/images/products/gaming-mouse.jpg",
    rating: 4.7,
    reviewCount: 187,
    stock: 12,
    tag: "Sale",
    description:
      "Lightweight 63g gaming mouse with a 16,000 DPI optical sensor, braided paracord cable and PTFE feet for smooth, fast glides.",
    specs: [
      { label: "Sensor", value: "Optical, 16,000 DPI" },
      { label: "Weight", value: "63 g" },
      { label: "Polling Rate", value: "1000 Hz" },
      { label: "Cable", value: "1.8 m paracord" },
    ],
  },
  {
    id: "5",
    name: "Noise-Cancelling Wireless Headset",
    brand: "RanTech Pro",
    category: "Audio",
    price: 3499,
    image: "/images/products/wireless-headset.jpg",
    rating: 4.7,
    reviewCount: 132,
    stock: 9,
    tag: "Best Seller",
    description:
      "Over-ear headset with active noise cancellation, a flip-to-mute boom mic and 40 hours of battery life. Ideal for calls, meetings and gaming.",
    specs: [
      { label: "Drivers", value: "40 mm dynamic" },
      { label: "Noise Cancelling", value: "Active (ANC)" },
      { label: "Battery", value: "Up to 40 hours" },
      { label: "Microphone", value: "Detachable boom mic" },
    ],
  },
  {
    id: "6",
    name: "True Wireless Earbuds",
    brand: "RanTech",
    category: "Audio",
    price: 1799,
    originalPrice: 2199,
    image: "/images/products/wireless-earbuds.jpg",
    rating: 4.4,
    reviewCount: 241,
    stock: 30,
    tag: "Sale",
    description:
      "Compact earbuds with touch controls, IPX5 water resistance and a pocket-size charging case that gives up to 28 hours of total playtime.",
    specs: [
      { label: "Bluetooth", value: "5.3" },
      { label: "Water Resistance", value: "IPX5" },
      { label: "Playtime", value: "7 h (28 h with case)" },
      { label: "Charging", value: "USB-C" },
    ],
  },
  {
    id: "7",
    name: "65W GaN Fast Charger",
    brand: "RanTech",
    category: "Chargers & Cables",
    price: 1199,
    image: "/images/products/gan-charger.jpg",
    rating: 4.8,
    reviewCount: 176,
    stock: 50,
    tag: "Best Seller",
    description:
      "Small 65W charger with two USB-C ports and one USB-A port. Fast-charges a laptop, phone and earbuds at the same time.",
    specs: [
      { label: "Total Output", value: "65 W" },
      { label: "Ports", value: "2x USB-C, 1x USB-A" },
      { label: "Technology", value: "GaN, Power Delivery 3.0" },
      { label: "Plug", value: "Foldable Type A" },
    ],
  },
  {
    id: "8",
    name: "Braided USB-C to USB-C Cable 2m",
    brand: "RanTech",
    category: "Chargers & Cables",
    price: 349,
    image: "/images/products/usb-c-cable.jpg",
    rating: 4.5,
    reviewCount: 305,
    stock: 120,
    description:
      "Durable nylon-braided cable that supports 100W charging and 480Mbps data transfer. Tested to survive 20,000 bends.",
    specs: [
      { label: "Length", value: "2 m" },
      { label: "Max Power", value: "100 W" },
      { label: "Data Speed", value: "480 Mbps" },
      { label: "Material", value: "Nylon braided" },
    ],
  },
  {
    id: "9",
    name: "Portable SSD 1TB",
    brand: "RanTech Pro",
    category: "Storage",
    price: 4299,
    originalPrice: 4999,
    image: "/images/products/portable-ssd.jpg",
    rating: 4.9,
    reviewCount: 88,
    stock: 15,
    tag: "Sale",
    description:
      "Pocket-size external SSD with read speeds up to 1,050MB/s. Shock-resistant aluminum body and USB-C connection for laptops, phones and consoles.",
    specs: [
      { label: "Capacity", value: "1 TB" },
      { label: "Read Speed", value: "Up to 1,050 MB/s" },
      { label: "Interface", value: "USB 3.2 Gen 2, USB-C" },
      { label: "Body", value: "Aluminum, drop-resistant" },
    ],
  },
  {
    id: "10",
    name: "USB 3.2 Flash Drive 128GB",
    brand: "RanTech",
    category: "Storage",
    price: 599,
    image: "/images/products/flash-drive.jpg",
    rating: 4.3,
    reviewCount: 142,
    stock: 80,
    description:
      "Metal flash drive with a key-ring loop and read speeds up to 150MB/s. Ideal for school files, backups and quick transfers.",
    specs: [
      { label: "Capacity", value: "128 GB" },
      { label: "Read Speed", value: "Up to 150 MB/s" },
      { label: "Interface", value: "USB 3.2 Gen 1" },
      { label: "Body", value: "Zinc alloy" },
    ],
  },
  {
    id: "11",
    name: "7-in-1 USB-C Hub",
    brand: "RanTech",
    category: "Accessories",
    price: 1499,
    image: "/images/products/usb-c-hub.jpg",
    rating: 4.6,
    reviewCount: 119,
    stock: 22,
    tag: "New",
    description:
      "Adds HDMI 4K, three USB-A ports, SD and microSD card readers and 100W pass-through charging to your USB-C laptop.",
    specs: [
      { label: "Ports", value: "HDMI, 3x USB-A, SD, microSD, USB-C PD" },
      { label: "HDMI Output", value: "4K at 30Hz" },
      { label: "Pass-through", value: "100 W" },
      { label: "Body", value: "Aluminum" },
    ],
  },
  {
    id: "12",
    name: "Adjustable Aluminum Laptop Stand",
    brand: "RanTech",
    category: "Accessories",
    price: 999,
    image: "/images/products/laptop-stand.jpg",
    rating: 4.7,
    reviewCount: 203,
    stock: 35,
    description:
      "Foldable laptop stand with six height levels that raises your screen to eye level. Fits laptops from 10 to 17 inches.",
    specs: [
      { label: "Fits", value: "10 to 17 inch laptops" },
      { label: "Height Levels", value: "6" },
      { label: "Max Load", value: "10 kg" },
      { label: "Material", value: "Aluminum alloy" },
    ],
  },
];

export function fetchProductsFromApi({ shouldFail = false, delayMs = 700 }: FetchOptions = {}): Promise<Product[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Failed to reach the product catalog. Please try again."));
        return;
      }
      resolve(PRODUCTS);
    }, delayMs);
  });
}

export function fetchProductByIdFromApi(id: string, { shouldFail = false, delayMs = 500 }: FetchOptions = {}): Promise<Product> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Failed to load this product. Please try again."));
        return;
      }
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) {
        reject(new Error("Product not found."));
        return;
      }
      resolve(product);
    }, delayMs);
  });
}
