import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const BRAND = "CPNA Food Stuff";
const PHONE_DISPLAY = "+971 56 957 5751";
const PHONE_TEL = "+971569575751";
const WHATSAPP = "https://wa.me/971569575751";
const EMAIL = "Cpnafoodstuff@gmail.com";
const WEBSITE = "https://www.cpnafoods.shop";
const PAGE_URL = `${WEBSITE}/user/about`;
const ADDRESS_LINE1 = "Al Aweer Vegetables & Fruits Market";
const ADDRESS_LINE2 = "Dubai, United Arab Emirates";

const highlights = [
  { value: "India & Global", label: "Direct Import" },
  { value: "Air + Container", label: "Shipment Modes" },
  { value: "Fresh Produce", label: "Fruits & Vegetables" },
  { value: "Always Open", label: "Reach Us Anytime" },
];

const values = [
  {
    icon: "🍎",
    title: "Fresh",
    desc: "Fruits and vegetables imported to the UAE, with air shipment for quick delivery so produce reaches Dubai fresh.",
  },
  {
    icon: "✅",
    title: "Quality",
    desc: "We care about what we supply. Every consignment is chosen to meet the quality UAE buyers expect.",
  },
  {
    icon: "🤝",
    title: "Trusted",
    desc: "Honest dealings and long-term relationships with exporters in India, regional partners, and buyers in the UAE.",
  },
  {
    icon: "🚢",
    title: "Air & Container Shipping",
    desc: "Fast air freight for delicate perishables and full containers for larger seasonal and wholesale volumes.",
  },
];

const steps = [
  { tag: "Step 1", text: "Partner with genuine exporters in India and global growers" },
  { tag: "Step 2", text: "Ship by air or container, depending on the product" },
  { tag: "Step 3", text: "Receive and supply at Al Aweer Market, Dubai" },
  { tag: "Step 4", text: "Deliver fresh produce to Dubai homes and UAE buyers" },
];

const seoLinks = [
  { to: "/fruits-home-delivery-dubai", label: "Fruits Home Delivery Dubai" },
  { to: "/vegetables-home-delivery-dubai", label: "Vegetables Home Delivery Dubai" },
  { to: "/indian-fruits-vegetables-uae", label: "Indian Fruits & Vegetables UAE" },
  { to: "/pakistani-fruits-vegetables-uae", label: "Pakistani Fruits & Vegetables UAE" },
  { to: "/imported-exotic-fruits-dubai", label: "Imported & Exotic Fruits Dubai" },
];

export default function AboutUs() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const title = `About Us - ${BRAND} | Fruits & Vegetables Importer in Dubai, UAE`;
  const description =
    "CPNA Food Stuff imports fresh fruits & vegetables to the UAE by air and container. Based at Al Aweer Market, Dubai. Home delivery & exporter partnerships welcome.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${WEBSITE}/` },
          { "@type": "ListItem", position: 2, name: "About Us", item: PAGE_URL },
        ],
      },
      {
        "@type": "Organization",
        name: BRAND,
        url: WEBSITE,
        email: EMAIL,
        telephone: PHONE_TEL,
        address: {
          "@type": "PostalAddress",
          streetAddress: ADDRESS_LINE1,
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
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

      <div className="min-h-screen bg-[#fafaf7] font-sans text-gray-800">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-8 left-10 text-8xl">🥭</div>
            <div className="absolute bottom-10 right-10 text-8xl">🥦</div>
            <div className="absolute top-1/2 left-1/3 text-6xl">🍅</div>
          </div>
          <div
            className={`relative max-w-4xl mx-auto px-6 py-24 text-center transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest mb-5">
              Al Aweer Market · Dubai, UAE
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5 drop-shadow">
              Fresh Fruits &amp; Vegetables,
              <br />
              <span className="text-yellow-300">Delivered Across Dubai &amp; the UAE</span>
            </h1>
            <p className="text-lg text-green-100 max-w-xl mx-auto leading-relaxed">
              Fresh • Quality • Trusted. {BRAND} supplies fruits and vegetables in the UAE, importing from India and global markets by air and container.
            </p>
          </div>
        </section>

        {/* Highlights */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-xl md:text-2xl font-extrabold text-green-700">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Who We Are */}
        <section className="max-w-4xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <span className="text-xs font-bold uppercase tracking-widest text-green-600">Who We Are</span>
              <h2 className="text-3xl font-extrabold mt-2 mb-5 text-gray-800 leading-snug">
                A Bridge Between <span className="text-green-600">Farms &amp; UAE Markets</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {BRAND} imports fruits and vegetables from India and global origins and supplies them in the UAE. Most of our produce arrives by air shipment, and we also bring in containers for bulk orders.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We are based at the Al Aweer Vegetables &amp; Fruits Market in Dubai, right where the UAE&apos;s fresh produce trade happens.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our promise is simple: fresh, good-quality produce from people you can trust.
              </p>
            </div>

            {/* How we work */}
            <div className="md:w-1/2 w-full">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-2xl p-8">
                <p className="text-sm font-bold text-green-700 mb-5 uppercase tracking-wide">How We Work</p>
                <div className="space-y-5">
                  {steps.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="min-w-[64px] text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded text-center mt-0.5">
                        {item.tag}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-white border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-green-600">What We Stand For</span>
              <h2 className="text-3xl font-extrabold mt-2 text-gray-800">Our Values</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-6 rounded-xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all duration-300 bg-white"
                >
                  <div className="text-3xl mt-1">{v.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{v.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Exporter Partnership */}
        <section className="max-w-4xl mx-auto px-6 py-16">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-2xl p-8 md:p-10 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-green-600">Partner With Us</span>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-2 mb-4 text-gray-800">
              Are You an Exporter or Produce Supplier?
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto leading-relaxed mb-6">
              We are looking for exporters who want a real business partnership. If you export fruits or vegetables and want a dependable buyer in the UAE, get in touch.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-block bg-white border border-green-300 text-green-700 hover:bg-green-50 font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Send an Email
              </a>
            </div>
          </div>
        </section>

        {/* Explore Produce Pages */}
        <section className="max-w-4xl mx-auto px-6 pb-12">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 text-center">
            <h2 className="text-lg font-extrabold text-gray-800 mb-3">Explore Our Dubai Delivery Pages</h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {seoLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3.5 py-2 rounded-full hover:bg-green-100 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Us */}
        <section className="max-w-4xl mx-auto px-6 pb-16">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-green-600">Get in Touch</span>
            <h2 className="text-3xl font-extrabold mt-2 text-gray-800">Contact Us</h2>
            <p className="text-gray-500 mt-3 text-sm max-w-md mx-auto">
              Questions, orders or partnership enquiries — we&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center gap-4 p-5 rounded-xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all duration-300 bg-white group"
            >
              <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-xl group-hover:bg-green-200 transition-colors">
                📞
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium mb-0.5">Call / WhatsApp</p>
                <p className="font-bold text-gray-800">{PHONE_DISPLAY}</p>
              </div>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-4 p-5 rounded-xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all duration-300 bg-white group"
            >
              <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-xl group-hover:bg-green-200 transition-colors">
                ✉️
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-400 font-medium mb-0.5">Email Us</p>
                <p className="font-bold text-gray-800 break-all">{EMAIL}</p>
              </div>
            </a>

            <a
              href={WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all duration-300 bg-white group"
            >
              <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-xl group-hover:bg-green-200 transition-colors">
                🌐
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium mb-0.5">Website</p>
                <p className="font-bold text-gray-800">cpnafoods.shop</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 rounded-xl border border-gray-100 bg-white">
              <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-xl">
                📍
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium mb-0.5">Our Location</p>
                <p className="font-bold text-gray-800 leading-snug">
                  {ADDRESS_LINE1},<br />
                  {ADDRESS_LINE2}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-green-700 text-white">
          <div className="max-w-4xl mx-auto px-6 py-14 text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3">
              Fresh • Quality • Trusted 🌿
            </h2>
            <p className="text-green-200 text-base">
              Your reliable fruits &amp; vegetables supplier in the UAE.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
