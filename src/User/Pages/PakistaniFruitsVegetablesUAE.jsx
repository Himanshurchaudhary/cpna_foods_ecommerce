import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useCatalogSeoData } from "../../hooks/useCatalogSeoData";

const BRAND = "CPNA Food Stuff";
const WHATSAPP = "https://wa.me/971569575751";
const SITE_URL = "https://www.cpnafoods.shop";
const PAGE_URL = `${SITE_URL}/pakistani-fruits-vegetables-uae`;

const CATEGORY_IDS = [];
const KEYWORDS = ["pakistan", "pakistani", "chaunsa", "sindhri", "kinnow", "mango", "potato", "orange", "citrus", "melon"];

const highlights = [
  { icon: "🥭", origin: "Pakistan", name: "Chaunsa & Sindhri Mangoes", desc: "Highly requested Pakistani mango varieties brought in during peak summer harvest windows." },
  { icon: "🍊", origin: "Pakistan", name: "Kinnow & Winter Citrus", desc: "Sweet, easy-peel kinnow mandarins stocked for juicing and family fruit bowls." },
  { icon: "🥔", origin: "Pakistan", name: "Potatoes & Root Staples", desc: "Durable cooking staples suited for everyday dishes and bulk kitchen prep." },
  { icon: "🥬", origin: "Regional", name: "Seasonal Greens & Herbs", desc: "Fresh South Asian cooking greens paired with daily staples from Al Aweer Market." },
  { icon: "🍈", origin: "Seasonal", name: "Melons & Orchard Picks", desc: "Rotating harvest items added whenever quality and cold-chain timing align." },
  { icon: "🤝", origin: "Bulk Desk", name: "Custom Crate Orders", desc: "Coordinate box quantities for homes, gatherings, and trade buyers via WhatsApp." },
];

const faqs = [
  { q: "When are Pakistani mangoes like Chaunsa and Sindhri available in Dubai?", a: "Availability follows natural summer harvest windows from Pakistan. Check our live catalog or message WhatsApp for current arrivals." },
  { q: "Can I mix Pakistani, Indian, and imported fruits in one order?", a: "Yes. Customers can combine any in-stock products from different countries in a single checkout." },
  { q: "Do you deliver Pakistani produce across Dubai?", a: "Yes, we deliver across major Dubai communities with slots confirmed at checkout." },
  { q: "How do I inquire about wholesale kinnow or mango boxes?", a: "Contact us on WhatsApp (+971 56 957 5751) with your desired quantity and location." },
];

const relatedLinks = [
  { to: "/fruits-home-delivery-dubai", label: "Fruits Home Delivery Dubai" },
  { to: "/vegetables-home-delivery-dubai", label: "Vegetables Home Delivery Dubai" },
  { to: "/indian-fruits-vegetables-uae", label: "Indian Fruits & Vegetables UAE" },
  { to: "/imported-exotic-fruits-dubai", label: "Imported & Exotic Fruits Dubai" },
];

export default function PakistaniFruitsVegetablesUAE() {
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

  const title = `Pakistani Fruits & Vegetables in UAE | Chaunsa, Kinnow Delivery Dubai - ${BRAND}`;
  const description =
    "Order fresh Pakistani fruits and vegetables in Dubai & UAE. Seasonal Chaunsa & Sindhri mangoes, kinnow citrus, and daily produce delivered by CPNA Food Stuff.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Pakistani Fruits & Vegetables UAE", item: PAGE_URL },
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
              Regional Import · Pakistan to UAE
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Pakistani Fruits &amp; Vegetables <span className="text-yellow-300">Delivered in the UAE</span>
            </h1>
            <p className="text-base md:text-lg text-green-100 max-w-2xl mx-auto mb-7">
              Seasonal Chaunsa and Sindhri mangoes, juicy winter kinnow, and everyday South Asian produce delivered across Dubai.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/user/product" className="bg-white text-green-700 font-bold px-6 py-3 rounded-full">Browse Live Stock</Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="bg-green-900/60 text-white font-semibold px-6 py-3 rounded-full border border-white/30">Check Arrival on WhatsApp</a>
            </div>
          </div>
        </section>

        {matchedCategories.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 pt-10">
            <h2 className="text-lg font-extrabold text-gray-800 mb-3">Live Regional Categories</h2>
            <div className="flex flex-wrap gap-2">
              {matchedCategories.map((cat) => (
                <Link key={cat.id} to={`/user/product?categories=${cat.id}`} className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3.5 py-2 rounded-full">{cat.name}</Link>
              ))}
            </div>
          </section>
        )}

        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Available Produce</h2>
            <Link to="/user/product" className="text-sm font-bold text-green-700 hover:underline">View All →</Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => <div key={i} className="h-52 rounded-xl bg-gray-100 animate-pulse" />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((p) => {
                const name = p.name || p.title || "Fresh Produce";
                const price = Number(p.sellingPrice || p.oldPrice || 0);
                const img = p.thumbnail || p.image || p.images?.[0];
                const to = p.slug ? `/products/${p.slug}` : "/user/product";
                return (
                  <Link key={p.id || name} to={to} className="bg-white rounded-xl border border-gray-100 p-3.5 hover:border-green-300 hover:shadow-md flex flex-col">
                    <div className="h-36 rounded-lg bg-gray-50 overflow-hidden mb-3">
                      {img && <img src={img} alt={`${name} Pakistani produce Dubai`} loading="lazy" className="w-full h-full object-cover" />}
                    </div>
                    <h3 className="font-bold text-sm text-gray-800 line-clamp-2">{name}</h3>
                    <p className="text-green-700 font-extrabold text-sm mt-auto pt-2">AED {price.toFixed(2)}</p>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-sm text-gray-600">
              Seasonal stock is updating. <Link to="/user/product" className="text-green-700 font-semibold underline">Browse full catalog</Link>.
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
          <div className="bg-white rounded-2xl border border-gray-100 p-7 text-sm text-gray-600 leading-relaxed">
            <h2 className="text-xl font-extrabold text-gray-800 mb-2">Serving Diverse South Asian Households in Dubai</h2>
            <p>
              Across Dubai and the wider UAE, shoppers actively search for authentic Pakistani seasonal produce during mango season, winter citrus months, and festive gatherings. {BRAND} keeps these seasonal highlights accessible online alongside Indian and global imports.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-4">Pakistani Produce FAQs</h2>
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
            <h2 className="text-xl font-extrabold">Explore More Collections</h2>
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
