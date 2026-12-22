import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useCatalogSeoData } from "../../hooks/useCatalogSeoData";

const BRAND = "CPNA Food Stuff";
const WHATSAPP = "https://wa.me/971569575751";
const SITE_URL = "https://www.cpnafoods.shop";
const PAGE_URL = `${SITE_URL}/imported-exotic-fruits-dubai`;

const CATEGORY_IDS = [];
const KEYWORDS = ["exotic", "imported", "dragon", "kiwi", "berry", "blueberry", "strawberry", "avocado", "plum", "lychee", "passion", "coconut", "pomelo"];

const items = [
  { icon: "🐉", origin: "Tropical Import", name: "Dragon Fruit & Passion Fruit", desc: "Vibrant exotic fruits suited for smoothie bowls, salads, and hospitality platters." },
  { icon: "🥝", origin: "International", name: "Kiwi, Plums & Stone Fruit", desc: "Selected for aroma, firmness, and shelf life during UAE transit." },
  { icon: "🫐", origin: "Air Freight", name: "Blueberries & Fresh Berries", desc: "Chilled punnets handled carefully to reduce bruising and retain freshness." },
  { icon: "🥑", origin: "Global Import", name: "Avocados & Hass Lots", desc: "Creamy, nutrient-rich avocados ideal for daily breakfasts and salads." },
  { icon: "🥥", origin: "Tropical", name: "Fresh Coconuts & Pomelo", desc: "Refreshing international picks well suited to warm Dubai weather." },
  { icon: "🎁", origin: "Gifting", name: "Exotic Fruit Hampers", desc: "Custom curated gift boxes for offices, hosts, and special occasions." },
];

const faqs = [
  { q: "Where do CPNA Food Stuff exotic fruits come from?", a: "Origins rotate through the year based on global harvest calendars, cold-chain availability, and Dubai import schedules." },
  { q: "Can I order a single pack of exotic fruits for home delivery in Dubai?", a: "Yes. Add individual punnets or fruits to your cart alongside everyday fruits and vegetables." },
  { q: "How do you maintain quality on delicate berries and avocados?", a: "We prioritize temperature-aware handling and prompt dispatch through our Dubai supply chain." },
  { q: "Do you offer custom exotic fruit gift boxes?", a: "Yes. Message us on WhatsApp with your preferred date, budget, and fruit choices." },
];

const relatedLinks = [
  { to: "/fruits-home-delivery-dubai", label: "Fruits Home Delivery Dubai" },
  { to: "/vegetables-home-delivery-dubai", label: "Vegetables Home Delivery Dubai" },
  { to: "/indian-fruits-vegetables-uae", label: "Indian Fruits & Vegetables UAE" },
  { to: "/pakistani-fruits-vegetables-uae", label: "Pakistani Fruits & Vegetables UAE" },
];

export default function ImportedExoticFruitsDubai() {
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

  const title = `Imported & Exotic Fruits Dubai | Buy Berries, Avocado, Dragon Fruit Online - ${BRAND}`;
  const description =
    "Shop imported and exotic fruits online in Dubai, UAE. Fresh dragon fruit, kiwi, berries, avocado, and global fruit hampers delivered by CPNA Food Stuff.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Imported & Exotic Fruits Dubai", item: PAGE_URL },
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
              Global Sourcing · Exotic &amp; Imported Fruits
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Imported &amp; Exotic Fruits <span className="text-yellow-300">in Dubai, UAE</span>
            </h1>
            <p className="text-base md:text-lg text-green-100 max-w-2xl mx-auto mb-7">
              International dragon fruit, avocados, fresh berries, kiwi, and curated gift boxes delivered across Dubai from {BRAND}.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/user/product" className="bg-white text-green-700 font-bold px-6 py-3 rounded-full">Shop Exotic Fruits</Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="bg-green-900/60 text-white font-semibold px-6 py-3 rounded-full border border-white/30">Order Custom Box</a>
            </div>
          </div>
        </section>

        {matchedCategories.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 pt-10">
            <h2 className="text-lg font-extrabold text-gray-800 mb-3">Live Exotic &amp; Imported Categories</h2>
            <div className="flex flex-wrap gap-2">
              {matchedCategories.map((cat) => (
                <Link key={cat.id} to={`/user/product?categories=${cat.id}`} className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3.5 py-2 rounded-full">{cat.name}</Link>
              ))}
            </div>
          </section>
        )}

        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Available Exotic Fruits</h2>
            <Link to="/user/product" className="text-sm font-bold text-green-700 hover:underline">View All →</Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => <div key={i} className="h-52 rounded-xl bg-gray-100 animate-pulse" />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((p) => {
                const name = p.name || p.title || "Exotic Fruit";
                const price = Number(p.sellingPrice || p.oldPrice || 0);
                const img = p.thumbnail || p.image || p.images?.[0];
                const to = p.slug ? `/products/${p.slug}` : "/user/product";
                return (
                  <Link key={p.id || name} to={to} className="bg-white rounded-xl border border-gray-100 p-3.5 hover:border-green-300 hover:shadow-md flex flex-col">
                    <div className="h-36 rounded-lg bg-gray-50 overflow-hidden mb-3">
                      {img && <img src={img} alt={`${name} exotic fruit Dubai`} loading="lazy" className="w-full h-full object-cover" />}
                    </div>
                    <h3 className="font-bold text-sm text-gray-800 line-clamp-2">{name}</h3>
                    <p className="text-green-700 font-extrabold text-sm mt-auto pt-2">AED {price.toFixed(2)}</p>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-sm text-gray-600">
              Imported exotic stock is updating. <Link to="/user/product" className="text-green-700 font-semibold underline">Browse full catalog</Link>.
            </div>
          )}
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {items.map((item) => (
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
            <h2 className="text-xl font-extrabold text-gray-800 mb-2">Global Fruit Variety with Dubai Home Delivery</h2>
            <p>
              From antioxidant-rich berries and creamy Hass avocados to tropical dragon fruit and kiwi, {BRAND} brings multi-country produce together with everyday Indian and Pakistani essentials in one seamless checkout.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-4">Exotic Fruit FAQs</h2>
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
            <h2 className="text-xl font-extrabold">Explore All Dubai Delivery Pages</h2>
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
