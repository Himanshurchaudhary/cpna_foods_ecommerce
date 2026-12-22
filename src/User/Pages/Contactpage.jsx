import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const BRAND = "CPNA Food Stuff";
const PHONE_DISPLAY = "+971 56 957 5751";
const PHONE_TEL = "+971569575751";
const WHATSAPP_URL = "https://wa.me/971569575751";
const EMAIL = "Cpnafoodstuff@gmail.com";
const SITE_URL = "https://www.cpnafoods.shop";
const PAGE_URL = `${SITE_URL}/user/contect`;
const ADDRESS = "Al Aweer Vegetables & Fruits Market, Dubai, UAE";

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

const seoLinks = [
  { to: "/fruits-home-delivery-dubai", label: "Fruits Delivery Dubai" },
  { to: "/vegetables-home-delivery-dubai", label: "Vegetables Delivery Dubai" },
  { to: "/indian-fruits-vegetables-uae", label: "Indian Produce UAE" },
  { to: "/pakistani-fruits-vegetables-uae", label: "Pakistani Produce UAE" },
  { to: "/imported-exotic-fruits-dubai", label: "Imported & Exotic Fruits" },
];

const agentBg = {
  background: "linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 100%)",
};

function AgentIllustration() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center rounded-2xl overflow-hidden relative"
      style={agentBg}
    >
      <div className="absolute w-64 h-64 rounded-full bg-white/40 -top-10 -right-10" />
      <div className="absolute w-40 h-40 rounded-full bg-white/30 bottom-4 left-4" />

      <svg viewBox="0 0 200 220" className="w-56 h-56 relative z-10" fill="none">
        <ellipse cx="100" cy="195" rx="55" ry="28" fill="#d1d5db" />
        <rect x="62" y="145" width="76" height="60" rx="18" fill="#ffffff" />
        <circle cx="85" cy="165" r="3" fill="#e5e7eb" />
        <circle cx="100" cy="165" r="3" fill="#e5e7eb" />
        <circle cx="115" cy="165" r="3" fill="#e5e7eb" />
        <rect x="88" y="130" width="24" height="20" rx="8" fill="#fcd9bd" />
        <ellipse cx="100" cy="110" rx="36" ry="38" fill="#fcd9bd" />
        <ellipse cx="100" cy="82" rx="36" ry="22" fill="#6b4226" />
        <rect x="64" y="82" width="10" height="28" rx="5" fill="#6b4226" />
        <rect x="126" y="82" width="10" height="28" rx="5" fill="#6b4226" />
        <ellipse cx="88" cy="112" rx="5" ry="5.5" fill="white" />
        <ellipse cx="112" cy="112" rx="5" ry="5.5" fill="white" />
        <circle cx="89" cy="113" r="3" fill="#374151" />
        <circle cx="113" cy="113" r="3" fill="#374151" />
        <path d="M88 126 Q100 135 112 126" stroke="#c97d60" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M64 100 Q64 68 100 68 Q136 68 136 100" stroke="#1f2937" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="56" y="98" width="14" height="18" rx="7" fill="#374151" />
        <rect x="130" y="98" width="14" height="18" rx="7" fill="#374151" />
        <path d="M130 112 Q148 122 142 135" stroke="#374151" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="142" cy="137" r="4" fill="#22c55e" />
        <ellipse cx="72" cy="200" rx="12" ry="8" fill="#fcd9bd" />
        <ellipse cx="128" cy="200" rx="12" ry="8" fill="#fcd9bd" />
        <rect x="128" y="188" width="3" height="22" rx="1.5" transform="rotate(-20 128 188)" fill="#ef4444" />
      </svg>

      <div className="absolute bottom-0 left-0 right-0 h-12 bg-white/50 rounded-b-2xl flex items-center px-6 gap-3">
        <div className="w-20 h-6 bg-white rounded shadow-sm" />
        <div className="w-8 h-8 rounded bg-green-200" />
      </div>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all bg-white";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | demo | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.subject || !form.message) {
      setErrorMsg("Please fill in all required fields.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMsg("");

    try {
      if (!window.emailjs) {
        await new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });
        window.emailjs.init(EMAILJS_PUBLIC_KEY);
      }

      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.fullName,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setForm({ fullName: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      if (
        EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID" ||
        EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY"
      ) {
        setStatus("demo");
      } else {
        setErrorMsg("Failed to send message. Please try again.");
        setStatus("error");
      }
    }
  };

  const title = `Contact Us - ${BRAND} | Dubai Fruit & Vegetable Delivery Support`;
  const description =
    "Contact CPNA Food Stuff at Al Aweer Market, Dubai for fresh fruit & vegetable orders, bulk inquiries, or exporter partnerships. Call, WhatsApp, or email 24/7.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Contact Us", item: PAGE_URL },
        ],
      },
      {
        "@type": "ContactPage",
        name: title,
        description,
        url: PAGE_URL,
        mainEntity: {
          "@type": "Organization",
          name: BRAND,
          url: SITE_URL,
          email: EMAIL,
          telephone: PHONE_TEL,
          address: {
            "@type": "PostalAddress",
            streetAddress: ADDRESS,
            addressLocality: "Dubai",
            addressCountry: "AE",
          },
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

      <div className="min-h-screen bg-gray-50 px-4 py-12">
        <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-sm px-6 sm:px-8 py-10 space-y-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
              Contact {BRAND} — Dubai &amp; UAE Support
            </h1>
            <p className="text-sm text-gray-500">
              Orders, bulk crates, seasonal arrivals, or exporter partnerships — reach us 24/7 at {ADDRESS}.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Full Name" required>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={inputClass}
                  />
                </Field>
                <Field label="Phone Number" required>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. +971 50 000 0000"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Subject" required>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Enter subject line"
                  className={inputClass}
                />
              </Field>

              <Field label="Message" required>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message ..."
                  rows={6}
                  className={`${inputClass} resize-y`}
                />
              </Field>

              {status === "error" && <p className="text-sm text-red-500">{errorMsg}</p>}
              {status === "success" && (
                <p className="text-sm text-green-600 font-medium">
                  ✓ Message sent successfully! We&apos;ll get back to you soon.
                </p>
              )}
              {status === "demo" && (
                <div className="text-sm bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-yellow-800">
                  <p className="font-semibold mb-1">⚠ Demo Mode — Email Not Sent</p>
                  <p>
                    Replace EmailJS keys at the top of the file to enable real email delivery.
                  </p>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white text-sm font-semibold px-8 py-3 rounded-lg transition-colors cursor-pointer"
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>
              </div>
            </form>

            <div className="hidden lg:block w-80 h-auto min-h-72 flex-shrink-0">
              <AgentIllustration />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100 text-sm">
            <a href={`tel:${PHONE_TEL}`} className="p-4 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors">
              <p className="text-xs text-gray-500">Call / Phone</p>
              <p className="font-bold text-gray-900">{PHONE_DISPLAY}</p>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors">
              <p className="text-xs text-gray-500">WhatsApp Desk</p>
              <p className="font-bold text-green-700">Chat on WhatsApp</p>
            </a>
            <a href={`mailto:${EMAIL}`} className="p-4 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors">
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-bold text-gray-900 break-all">{EMAIL}</p>
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {seoLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-xs font-semibold bg-green-50 text-green-700 border border-green-200 px-3.5 py-1.5 rounded-full hover:bg-green-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
