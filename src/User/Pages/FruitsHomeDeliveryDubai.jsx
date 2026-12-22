import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useCatalogSeoData } from "../../hooks/useCatalogSeoData";

const BRAND = "CPNA Food Stuff";
const PHONE_DISPLAY = "+971 56 957 5751";
const WHATSAPP = "https://wa.me/971569575751";
const EMAIL = "Cpnafoodstuff@gmail.com";
const SITE_URL = "https://www.cpnafoods.shop";
const PAGE_URL = `${SITE_URL}/fruits-home-delivery-dubai`;

const CATEGORY_IDS = []; // Optional: apne backend fruit category IDs yahan daalein, e.g. [1, 2]
const KEYWORDS = ["fruit", "mango", "apple", "banana", "grape", "orange", "pomegranate", "berry", "kiwi", "melon", "papaya", "guava"];

const categories = [
  { icon: "🥭", origin: "India & Pakistan", name: "Seasonal Mangoes", desc: "Alphonso, Kesar, Chaunsa, and Sindhri mango arrivals during peak harvest windows for Dubai families and gifting." },
  { icon: "🍎", origin: "Global Import", name: "Apples, Pears & Citrus", desc: "Crisp red and green apples, juicy oranges, sweet lemons, and pears suited for daily breakfast and lunchboxes." },
  { icon: "🍇", origin: "International", name: "Grapes, Berries & Kiwi", desc: "Seedless green and black grapes, fresh strawberries, blueberries, and kiwi handled under cold-chain care." },
  { icon: "🍌", origin: "India & Regional", name: "Bananas, Sapota & Guava", desc: "Everyday South Asian favorites picked for natural sweetness, smoothies, and evening snacking." },
  { icon: "🍍", origin: "Tropical", name: "Pineapple, Papaya & Melons", desc: "Hydrating tropical fruits ideal for warm UAE afternoons, fresh juices, and family fruit salads." },
  { icon: "🎁", origin: "Curated", name: "Mixed Fruit Boxes & Bulk Lots", desc: "Custom assortments for homes, offices, hospitality teams, and wholesale crate inquiries." },
];

const dubaiAreas = [
  "Deira", "Bur Dubai", "Al Karama", "Al Satwa", "Business Bay", "Downtown Dubai",
  "Dubai Marina", "JLT", "JVC", "Al Barsha", "Al Nahda", "International City", "Silicon Oasis", "Mirdif",
];

const faqs = [
  {
    q: "How can I order fresh fruits home delivery in Dubai?",
    a: "Browse our live fruit catalog on CPNA Food Stuff website or Android app, add your preferred weight or pack to the cart, and confirm your Dubai address at checkout or via WhatsApp.",
  },
  {
    q: "Where does CPNA Food Stuff source its fruits in Dubai?",
    a: "Our supply chain operates from Al Aweer Vegetables & Fruits Market in Dubai, combining direct farm-to-flight Indian imports with Pakistani seasonal lots and global fruit arrivals.",
  },
  {
    q: "Do you deliver Indian and Pakistani mangoes in Dubai?",
    a: "Yes, during their natural harvest seasons. Alphonso and Kesar arrive during the Indian season, while Chaunsa and Sindhri arrive during the Pakistani summer window.",
  },
  {
    q: "Can I place bulk fruit orders for offices or events in Dubai?",
    a: "Yes. Share your required fruits, approximate carton count, and delivery location on WhatsApp (+971 56 957 5751) or email for current wholesale rates and availability.",
  },
];

const relatedLinks = [
  { to: "/vegetables-home-delivery-dubai", label: "Vegetables Home Delivery Dubai" },
  { to: "/indian-fruits-vegetables-uae", label: "Indian Fruits & Vegetables UAE" },
  { to: "/pakistani-fruits-vegetables-uae", label: "Pakistani Fruits & Vegetables UAE" },
  { to: "/imported-exotic-fruits-dubai", label: "Imported & Exotic Fruits Dubai" },
];

export default function FruitsHomeDeliveryDubai() {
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

  const title = `Fruits Home Delivery in Dubai | Buy Fresh Fruits Online UAE - ${BRAND}`;
  const description =
    "Order fresh fruits home delivery across Dubai, UAE. Shop seasonal mangoes, apples, grapes, bananas, and imported fruits from Al Aweer Market with CPNA Food Stuff.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Fruits Home Delivery Dubai", item: PAGE_URL },
        ],
      },
      { "@type": "CollectionPage", name: title, description, url: PAGE_URL },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen bg-[#fafaf7] text-gray-800">
        <section className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white">
          <div className={`max-w-5xl mx-auto px-6 py-20 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <span className="inline-block bg-white/20 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4">
              Al Aweer Market · Online Fruit Delivery Dubai
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Fresh Fruits Home Delivery <span className="text-yellow-300">in Dubai, UAE</span>
            </h1>
            <p className="text-base md:text-lg text-green-100 max-w-2xl mx-auto mb-7 leading-relaxed">
              Buy farm-fresh seasonal, tropical, Indian, Pakistani, and imported fruits online in Dubai with reliable doorstep delivery from {BRAND}.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/user/product" className="bg-white text-green-700 font-bold px-6 py-3 rounded-full hover:bg-green-50">
                Shop Live Fruits
              </Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="bg-green-900/60 text-white font-semibold px-6 py-3 rounded-full border border-white/30">
                Order on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Live Categories from Backend */}
        {matchedCategories.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 pt-10">
            <h2 className="text-lg font-extrabold text-gray-800 mb-3">Shop by Live Fruit Category</h2>
            <div className="flex flex-wrap gap-2">
              {matchedCategories.map((cat) => (
                <Link key={cat.id} to={`/user/product?categories=${cat.id}`} className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3.5 py-2 rounded-full">
                  {cat.name}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Live Products from Backend */}
        <section className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Available Fresh Fruits in Dubai</h2>
            <Link to="/user/product" className="text-sm font-bold text-green-700 hover:underline">View All Products →</Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => <div key={i} className="h-52 rounded-xl bg-gray-100 animate-pulse" />)}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((p) => {
                const name = p.name || p.title || "Fresh Fruit";
                const price = Number(p.sellingPrice || p.oldPrice || 0);
                const img = p.thumbnail || p.image || p.images?.[0];
                const to = p.slug ? `/products/${p.slug}` : "/user/product";
                return (
                  <Link key={p.id || name} to={to} className="bg-white rounded-xl border border-gray-100 p-3.5 hover:border-green-300 hover:shadow-md flex flex-col">
                    <div className="h-36 rounded-lg bg-gray-50 overflow-hidden mb-3">
                      {img && <img src={img} alt={`${name} fresh fruit delivery Dubai`} loading="lazy" className="w-full h-full object-cover" />}
                    </div>
                    <h3 className="font-bold text-sm text-gray-800 line-clamp-2">{name}</h3>
                    <p className="text-green-700 font-extrabold text-sm mt-auto pt-2">AED {price.toFixed(2)}</p>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-sm text-gray-600">
              Live fruit stock is updating. <Link to="/user/product" className="text-green-700 font-semibold underline">Browse full storefront</Link>.
            </div>
          )}
        </section>

        {/* Rich SEO Content */}
        <section className="max-w-5xl mx-auto px-6 pb-12">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-6">Complete Guide to Online Fruit Delivery in Dubai</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {categories.map((item) => (
              <div key={item.name} className="bg-white rounded-xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs font-semibold bg-green-50 text-green-700 px-2.5 py-1 rounded-full">{item.origin}</span>
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{item.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-7 space-y-4 text-sm text-gray-600 leading-relaxed">
            <h3 className="text-xl font-extrabold text-gray-800">Why Buy Fresh Fruits Online from CPNA Food Stuff?</h3>
            <p>
              Finding consistently fresh, export-grade fruits in Dubai can take hours of driving and parking around wholesale markets. {BRAND} brings direct sourcing from <strong>Al Aweer Vegetables &amp; Fruits Market</strong> straight to your home with simple online ordering and fast doorstep delivery across Dubai.
            </p>
            <p>
              Whether you need daily staples like bananas, apples, oranges, and seedless grapes, or seasonal South Asian favorites such as Alphonso mangoes, Kesar mangoes, Chaunsa, Sindhri, lychee, and pomegranates, our team prioritizes cold-chain handling and careful sorting before every dispatch.
            </p>
            <div className="pt-2">
              <h4 className="font-bold text-gray-800 mb-2">Dubai Communities We Deliver To</h4>
              <div className="flex flex-wrap gap-2">
                {dubaiAreas.map((area) => (
                  <span key={area} className="text-xs font-semibold bg-green-50 text-green-800 px-3 py-1 rounded-full">{area}</span>
                ))}
              </div>
            </div>
            <p className="pt-2">
              For custom fruit hampers, weekly family boxes, or wholesale inquiries, contact us on <strong>{PHONE_DISPLAY}</strong> or email <strong>{EMAIL}</strong>.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-12">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-4">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-800 mb-1.5">{f.q}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-16">
          <div className="bg-green-700 text-white rounded-2xl p-7 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold">Explore Related Fresh Delivery Pages</h2>
            <div className="flex flex-wrap gap-2">
              {relatedLinks.map((r) => (
                <Link key={r.to} to={r.to} className="bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-4 py-2 rounded-full">
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
