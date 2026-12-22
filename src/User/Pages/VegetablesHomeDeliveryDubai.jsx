import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useCatalogSeoData } from "../../hooks/useCatalogSeoData";

const BRAND = "CPNA Food Stuff";
const WHATSAPP = "https://wa.me/971569575751";
const SITE_URL = "https://www.cpnafoods.shop";
const PAGE_URL = `${SITE_URL}/vegetables-home-delivery-dubai`;

const CATEGORY_IDS = [];
const KEYWORDS = ["vegetable", "tomato", "onion", "potato", "okra", "bhindi", "chilli", "ginger", "garlic", "brinjal", "spinach", "coriander", "carrot", "cabbage", "lemon"];

const vegGroups = [
  { icon: "🍅", origin: "Daily Staples", name: "Tomatoes, Onions & Potatoes", desc: "Core kitchen essentials stocked fresh for Dubai households, meal prep, and restaurants." },
  { icon: "🥬", origin: "Chilled Greens", name: "Spinach, Coriander & Mint", desc: "Tender leafy greens and fresh herbs packed to preserve aroma and crunch." },
  { icon: "🌶️", origin: "India & Pakistan", name: "Green Chillies, Ginger & Garlic", desc: "Essential flavour bases for curries, dal, biryani, and everyday home cooking." },
  { icon: "🥒", origin: "South Asian", name: "Okra (Bhindi), Gourds & Brinjal", desc: "Authentic regional vegetables sorted for tenderness and minimal moisture loss." },
  { icon: "🥦", origin: "Imported", name: "Broccoli, Capsicum & Carrots", desc: "Crisp salad and stir-fry vegetables suitable for healthy daily meals." },
  { icon: "📦", origin: "Wholesale", name: "Restaurant & Family Crates", desc: "Bulk vegetable supply coordinated directly from Al Aweer Market, Dubai." },
];

const faqs = [
  { q: "Do you offer daily fresh vegetables home delivery in Dubai?", a: "Yes. Order everyday cooking vegetables and specialty South Asian produce online via CPNA Food Stuff for doorstep delivery across Dubai." },
  { q: "How should I keep delivered vegetables fresh longer?", a: "Store leafy greens dry in breathable bags inside the fridge crisper, keep okra and peppers dry, and store onions and potatoes in a cool, dark pantry." },
  { q: "Can I order Indian and Pakistani vegetables together?", a: "Yes. You can combine Indian, Pakistani, local, and imported vegetables in a single checkout." },
  { q: "Do restaurants and caterers get bulk vegetable pricing?", a: "Yes. Message our team on WhatsApp with your daily or weekly requirement list for wholesale pricing." },
];

const relatedLinks = [
  { to: "/fruits-home-delivery-dubai", label: "Fruits Home Delivery Dubai" },
  { to: "/indian-fruits-vegetables-uae", label: "Indian Fruits & Vegetables UAE" },
  { to: "/pakistani-fruits-vegetables-uae", label: "Pakistani Fruits & Vegetables UAE" },
  { to: "/imported-exotic-fruits-dubai", label: "Imported & Exotic Fruits Dubai" },
];

export default function VegetablesHomeDeliveryDubai() {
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

  const title = `Vegetables Home Delivery Dubai | Buy Fresh Sabzi Online UAE - ${BRAND}`;
  const description =
    "Order fresh vegetables home delivery across Dubai, UAE. Buy tomatoes, onions, potatoes, leafy greens, okra, and Indian vegetables online from Al Aweer Market.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Vegetables Home Delivery Dubai", item: PAGE_URL },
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
              Fresh Daily Sabzi · Dubai Doorstep Delivery
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Fresh Vegetables Home Delivery <span className="text-yellow-300">in Dubai</span>
            </h1>
            <p className="text-base md:text-lg text-green-100 max-w-2xl mx-auto mb-7">
              Shop crisp leafy greens, daily cooking staples, Indian vegetables, and imported produce delivered fresh across Dubai from {BRAND}.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/user/product" className="bg-white text-green-700 font-bold px-6 py-3 rounded-full">Shop Vegetables</Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="bg-green-900/60 text-white font-semibold px-6 py-3 rounded-full border border-white/30">Order on WhatsApp</a>
            </div>
          </div>
        </section>

        {matchedCategories.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 pt-10">
            <h2 className="text-lg font-extrabold text-gray-800 mb-3">Live Vegetable Categories</h2>
            <div className="flex flex-wrap gap-2">
              {matchedCategories.map((cat) => (
                <Link key={cat.id} to={`/user/product?categories=${cat.id}`} className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3.5 py-2 rounded-full">
                  {cat.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Live Vegetables in Stock</h2>
            <Link to="/user/product" className="text-sm font-bold text-green-700 hover:underline">View All →</Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => <div key={i} className="h-52 rounded-xl bg-gray-100 animate-pulse" />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((p) => {
                const name = p.name || p.title || "Fresh Vegetable";
                const price = Number(p.sellingPrice || p.oldPrice || 0);
                const img = p.thumbnail || p.image || p.images?.[0];
                const to = p.slug ? `/products/${p.slug}` : "/user/product";
                return (
                  <Link key={p.id || name} to={to} className="bg-white rounded-xl border border-gray-100 p-3.5 hover:border-green-300 hover:shadow-md flex flex-col">
                    <div className="h-36 rounded-lg bg-gray-50 overflow-hidden mb-3">
                      {img && <img src={img} alt={`${name} vegetables delivery Dubai`} loading="lazy" className="w-full h-full object-cover" />}
                    </div>
                    <h3 className="font-bold text-sm text-gray-800 line-clamp-2">{name}</h3>
                    <p className="text-green-700 font-extrabold text-sm mt-auto pt-2">AED {price.toFixed(2)}</p>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-sm text-gray-600">
              Live vegetable stock is updating. <Link to="/user/product" className="text-green-700 font-semibold underline">Browse full catalog</Link>.
            </div>
          )}
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {vegGroups.map((item) => (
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
            <h2 className="text-xl font-extrabold text-gray-800">Reliable Vegetable Supply from Al Aweer Market</h2>
            <p>
              Every home kitchen and restaurant in Dubai depends on fresh, well-graded vegetables. {BRAND} coordinates air and container shipments directly into Al Aweer Vegetables &amp; Fruits Market so households can buy online vegetables in Dubai—including onions, tomatoes, potatoes, okra, bitter gourd, drumsticks, chillies, ginger, garlic, and fresh herbs—without compromising on quality.
            </p>
            <p>
              Save time with fast mobile app reorders, transparent AED pricing, and flexible support for both retail baskets and bulk cartons.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-4">Vegetable Delivery FAQs</h2>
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
            <h2 className="text-xl font-extrabold">More Fresh Delivery Pages</h2>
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
