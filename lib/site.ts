export const site = {
  name: "Flora Jewels",
  legalName: "Flora – Artificial Jewellery Store",
  tagline: "Wear Your Shine",
  description:
    "Flora Jewels is Indore's biggest artificial jewellery store. Shop elegant, timeless imitation jewellery – kundan & polki sets, chokers, pearl necklaces, earrings, neck chains, bracelets and vintage watches – at 121 Bank Colony, Narendra Tiwari Marg, Indore.",
  // Absolute site URL, used for link previews (WhatsApp, Facebook, etc.), canonical URLs and the sitemap.
  // Set NEXT_PUBLIC_SITE_URL to your domain; on Vercel the production domain is picked up automatically.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    "https://www.florajewelsindore.com"
  ).replace(/\/$/, ""),
  phoneDisplay: "+91 99266 11136",
  phoneE164: "+919926611136",
  whatsappNumber: "919926611136",
  instagram: "https://www.instagram.com/flora_jewels_indore/",
  instagramHandle: "@flora_jewels_indore",
  address: {
    street: "121 Bank Colony, Narendra Tiwari Marg",
    locality: "Indore",
    region: "Madhya Pradesh",
    country: "IN",
    full: "121 Bank Colony, Narendra Tiwari Marg, Indore, Madhya Pradesh",
  },
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Flora+Artificial+Jewellery+Store+121+Bank+Colony+Narendra+Tiwari+Marg+Indore",
  mapsEmbed:
    "https://www.google.com/maps?q=121+Bank+Colony,+Narendra+Tiwari+Marg,+Indore&output=embed",
};

export function whatsappLink(message = "Hi Flora Jewels! I'd like to know more about your jewellery collection.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type Photo = { src: string; alt: string; title: string; reel: string };

const reel = (id: string) => `https://www.instagram.com/flora_jewels_indore/reel/${id}/`;

export const photos: Photo[] = [
  { src: "/images/polki-stone-necklace-set-store.jpg", title: "Polki & Stone Sets", alt: "Green and red stone polki necklace set inside Flora artificial jewellery store", reel: reel("DhAnUJTRE1_") },
  { src: "/images/kundan-choker-necklace-indore.jpg", title: "Kundan Chokers", alt: "Model wearing a kundan pearl choker necklace with jhumka earrings", reel: reel("DhIUXvPR07c") },
  { src: "/images/floral-statement-necklace-set.jpg", title: "Statement Floral Sets", alt: "Lilac floral statement necklace and earrings set displayed in the Flora store", reel: reel("DgxPqf1xRe8") },
  { src: "/images/pastel-pearl-necklace.jpg", title: "Pearl Necklaces", alt: "Long pastel pearl necklace held up in the Flora Jewels store", reel: reel("DhDRZPuxJ0T") },
  { src: "/images/kundan-earrings-with-sahara.jpg", title: "Kundan Earrings", alt: "Antique kundan earrings with pearl drops and sahara chain", reel: reel("Dg0Em0Yx83Q") },
  { src: "/images/bridal-necklace-set-flora-jewels.jpg", title: "Bridal Necklace Sets", alt: "Gold-finish bridal necklace set with matching earrings at Flora Jewels Indore", reel: reel("Dg-HQWLIDE1") },
  { src: "/images/layered-gold-chain-necklace.jpg", title: "Layered Neck Chains", alt: "Gold snake chain and pendant layering necklaces on a display bust", reel: reel("Dg45jiSxuhN") },
  { src: "/images/vintage-ladies-watch-indore.jpg", title: "Vintage Watches", alt: "Gold vintage-style ladies watch with crystal bezel", reel: reel("Dg7d4-RRLo_") },
  { src: "/images/dainty-everyday-bracelets.jpg", title: "Dainty Bracelets", alt: "Dainty everyday bracelets and bangles on display at Flora Jewels", reel: reel("DhF8TWwtmSP") },
  { src: "/images/layered-pendant-necklace.jpg", title: "Everyday Pendants", alt: "Minimal layered pendant necklace with gold hoop earrings", reel: reel("Dg2QkkAxslm") },
  { src: "/images/flora-jewels-indore-store-earrings-wall.jpg", title: "Visit Our Store", alt: "Earrings wall inside Flora Jewels at 121 Bank Colony, Indore", reel: reel("DhK-2Icx9CW") },
];

export const collections = [
  { name: "Earrings", img: "/images/collection-earrings.jpg", text: "Jhumkas, studs, hoops and viral themed earrings for every outfit.", msg: "Hi Flora! Please share your latest earrings collection." },
  { name: "Neck Chains", img: "/images/collection-neck-chains.jpg", text: "Trendy Pinterest-style chains and pendants made for layering.", msg: "Hi Flora! Please share your neck chains collection." },
  { name: "Necklace Sets", img: "/images/bridal-necklace-set-flora-jewels.jpg", text: "Kundan, polki and bridal sets that make every occasion special.", msg: "Hi Flora! Please share your necklace sets collection." },
  { name: "Rings & More", img: "/images/collection-rings.jpg", text: "Rings, bracelets, watches and accessories to complete your look.", msg: "Hi Flora! Please share your rings and accessories collection." },
];

export const faqs = [
  { q: "Where is Flora Jewels located in Indore?", a: "Our store is at 121 Bank Colony, Narendra Tiwari Marg, Indore, Madhya Pradesh. Tap “Get Directions” on this page to open it in Google Maps." },
  { q: "What kind of jewellery does Flora sell?", a: "We specialise in artificial (imitation) jewellery: kundan and polki necklace sets, chokers, bridal sets, pearl necklaces, earrings, neck chains, rings, bracelets and vintage-style watches." },
  { q: "Can I order on WhatsApp?", a: "Yes! Send us a message on WhatsApp at +91 99266 11136 with a screenshot of the piece you like and we will help you with availability and price." },
  { q: "Do you have any offers running?", a: "Check our Instagram highlights for the latest offers. Our launch offer: buy items worth ₹199 and get items worth ₹209 free." },
];
