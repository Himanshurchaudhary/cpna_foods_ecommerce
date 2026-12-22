import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useCatalogSeoData } from "../../hooks/useCatalogSeoData";

const BRAND = "CPNA Food Stuff";
const WHATSAPP = "https://wa.me/971569575751";
const EMAIL = "Cpnafoodstuff@gmail.com";
const SITE_URL = "https://www.cpnafoods.shop";
const PAGE_URL = `${SITE_URL}/indian-fruits-vegetables-uae`;

const CATEGORY_IDS = [];
const KEYWORDS = ["indian", "india", "alphonso", "kesar", "drumstick", "curry", "okra", "bhindi", "bitter gourd", "karela", "brinjal", "banana", "guava", "sapota", "pomegranate"];

const highlights = [
  { icon: "🥭", origin: "India", name: "Indian Mangoes & Seasonal Fruits", desc: "Authentic Alphonso, Kesar, and harvest-season fruits imported from certified Indian orchards." },
  { icon: "🥬", origin: "India", name: "Drumsticks, Okra & Bitter Gourd", desc: "Everyday South Asian vegetables essential for sambar, sabzi, poriyal, and festive meals." },
  { icon: "🌿", origin: "India", name: "Curry Leaves, Chillies & Ginger", desc: "Aromatic Indian herbs and roots that give home-cooked dishes their signature taste." },
  { icon: "🧅", origin: "India", name: "Red Onions & Root Staples", desc: "Consistent import lots supplied for both retail households and wholesale buyers." },
  { icon: "✈️", origin: "Logistics", name: "24h Air Freight & Containers", desc: "Air cargo for fast-moving perishables and sea containers for high-volume seasonal items." },
  { icon: "🤝", origin: "B2B Trade", name: "Indian Exporter Partnerships", desc: "We partner directly with compliant Indian exporters serving the Dubai and UAE market." },
];

const faqs = [
  { q: "Are your Indian fruits and vegetables imported directly from India?", a: "Yes. CPNA Food Stuff imports fresh produce from India to the UAE by both air cargo and sea containers, distributed via Al Aweer Market, Dubai." },
  { q: "Can Indian households in Dubai buy retail packs online?", a: "Yes. Shop directly on our website or mobile app for doorstep home delivery across Dubai." },
  { q: "Do you handle phytosanitary certified shipments?", a: "Yes, every commercial import lot follows full export documentation, cold-chain handling, and UAE import compliance." },
  { q: "How can Indian exporters contact CPNA Food Stuff?", a: `Send your product list and packing specs to ${EMAIL} or reach out on WhatsApp.` },
];

const relatedLinks = [
  { to: "/fruits-home-delivery-dubai", label: "Fruits Home Delivery Dubai" },
  { to: "/vegetables-home-delivery-dubai", label: "Vegetables Home Delivery Dubai" },
  { to: "/pakistani-fruits-vegetables-uae", label: "Pakistani Fruits & Vegetables UAE" },
  { to: "/imported-exotic-fruits-dubai", label: "Imported & Exotic Fruits Dubai" },
];

export default function IndianFruitsVegetablesUAE() {
  const [visible, setVisible] = useState(false);
  const { products, matchedCategories, loading } = useCatalogSeoData({
    categoryIds: CATEGORY_IDS,
    keywords: KEYWORDS,
    limit: 8,
  });

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  const title = `Indian Fruits & Vegetables in UAE | Online Import & Dubai Delivery - ${BRAND}`;
  const description =
    "Buy fresh Indian fruits and vegetables online in Dubai & UAE. Air-shipped mangoes, okra, drumsticks, curry leaves, and container produce imported by CPNA Food Stuff.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Indian Fruits & Vegetables UAE", item: PAGE_URL },
      ]},
      { "@type": "CollectionPage", name: title, description, url: PAGE_URL },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={PAGE_URL} />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen bg-[#fafaf7] text-gray-800">
        <section className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white">
          <div className={`max-w-5xl mx-auto px-6 py-20 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <span className="inline-block bg-white/20 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
              Direct Import · India to Dubai &amp; UAE
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Indian Fruits &amp; Vegetables <span className="text-yellow-300">in Dubai &amp; the UAE</span>
            </h1>
            <p className="text-base md:text-lg text-green-100 max-w-2xl mx-auto mb-7">
              Authentic farm-fresh Indian produce air-freighted and container-shipped straight to Al Aweer Market for retail delivery and wholesale trade.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/user/product" className="bg-white text-green-700 font-bold px-6 py-3 rounded-full">Shop Indian Produce</Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="bg-green-900/60 text-white font-semibold px-6 py-3 rounded-full border border-white/30">Order / Trade Inquiry</a>
            </div>
          </div>
        </section>

        {matchedCategories.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 pt-10">
            <h2 className="text-lg font-extrabold text-gray-800 mb-3">Live Indian Produce Categories</h2>
            <div className="flex flex-wrap gap-2">
              {matchedCategories.map((cat) => (
                <Link key={cat.id} to={`/user/product?categories=${cat.id}`} className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3.5 py-2 rounded-full">{cat.name}</Link>
              ))}
            </div>
          </section>
        )}

        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Available Indian Produce</h2>
            <Link to="/user/product" className="text-sm font-bold text-green-700 hover:underline">View All →</Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => <div key={i} className="h-52 rounded-xl bg-gray-100 animate-pulse" />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((p) => {
                const name = p.name || p.title || "Indian Produce";
                const price = Number(p.sellingPrice || p.oldPrice || 0);
                const img = p.thumbnail || p.image || p.images?.[0];
                const to = p.slug ? `/products/${p.slug}` : "/user/product";
                return (
                  <Link key={p.id || name} to={to} className="bg-white rounded-xl border border-gray-100 p-3.5 hover:border-green-300 hover:shadow-md flex flex-col">
                    <div className="h-36 rounded-lg bg-gray-50 overflow-hidden mb-3">
                      {img && <img src={img} alt={`${name} Indian produce UAE`} loading="lazy" className="w-full h-full object-cover" />}
                    </div>
                    <h3 className="font-bold text-sm text-gray-800 line-clamp-2">{name}</h3>
                    <p className="text-green-700 font-extrabold text-sm mt-auto pt-2">AED {price.toFixed(2)}</p>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-sm text-gray-600">
              Indian import lots are updating. <Link to="/user/product" className="text-green-700 font-semibold underline">View full catalog</Link>.
            </div>
          )}
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {highlights.map((item) => (
              <div key={item.name} className="bg-white rounded-xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs font-semibold bg-green-50 text-green-700 px-2.5 py-1 rounded-full">{item.origin}</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-7 text-sm text-gray-600 leading-relaxed space-y-3">
            <h2 className="text-xl font-extrabold text-gray-800">From Indian Farms to Dubai Kitchens</h2>
            <p>
              Since 2012, {BRAND} has specialized in moving fresh Indian fruits, vegetables, and agro commodities into the UAE with strict grading and cold-chain logistics. By balancing daily air cargo for delicate produce with container shipping for bulk orders, we serve both families shopping online in Dubai and supermarkets, restaurants, and market stalls at Al Aweer.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-4">Indian Produce FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 mb-1.5">{f.q}</h3>
                <p className="text-sm text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-16">
          <div className="bg-green-700 text-white rounded-2xl p-7 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold">Explore Other Origins &amp; Delivery</h2>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((r) => (
                <Link key={r.to} to={r.to} className="bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-4 py-2 rounded-full">{r.label}</Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
