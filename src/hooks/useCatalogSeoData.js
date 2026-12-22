import { useState, useEffect } from "react";

const API_BASE = import.meta.env.VITE_API_URL;
let catalogCache = null;
let inflightPromise = null;

async function loadCatalogOnce() {
  if (catalogCache) return catalogCache;
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    const [prodRes, catRes] = await Promise.all([
      fetch(`${API_BASE}/api/Products/allFree?page=1&limit=100`),
      fetch(`${API_BASE}/api/Category/all`),
    ]);

    const prodData = await prodRes.json();
    const catData = await catRes.json();

    const products = Array.isArray(prodData)
      ? prodData
      : prodData.products || prodData.data || [];

    const rawCats = Array.isArray(catData)
      ? catData
      : catData.categories || catData.data || [];

    const categories = rawCats.filter((c) => c.isActive !== false);

    catalogCache = { products, categories };
    return catalogCache;
  })();

  try {
    return await inflightPromise;
  } finally {
    inflightPromise = null;
  }
}

export function useCatalogSeoData({ categoryIds = [], keywords = [], limit = 8 }) {
  const [state, setState] = useState({
    products: [],
    matchedCategories: [],
    loading: true,
  });

  useEffect(() => {
    let active = true;

    loadCatalogOnce()
      .then(({ products, categories }) => {
        if (!active) return;

        const targetIds = new Set(categoryIds.map(String));

        // Parent category select ho toh uske subCategories bhi include karo
        categories.forEach((parent) => {
          if (targetIds.has(String(parent.id))) {
            (parent.subCategories || []).forEach((sub) => targetIds.add(String(sub.id)));
          }
        });

        const matchedCategories = categories.filter((c) => {
          if (targetIds.has(String(c.id))) return true;
          return (c.subCategories || []).some((sub) => targetIds.has(String(sub.id)));
        });

        const lowerKeywords = keywords.map((k) => k.toLowerCase());

        const filtered = products.filter((p) => {
          const pCatId = String(p.category_id || p.category?.id || "");
          const idMatch = targetIds.size > 0 && targetIds.has(pCatId);

          if (!lowerKeywords.length) return targetIds.size === 0 ? true : idMatch;

          const name = (p.name || p.title || "").toLowerCase();
          const catName = (
            typeof p.category === "object" ? p.category?.name : p.category || ""
          ).toLowerCase();
          const kwMatch = lowerKeywords.some((kw) => name.includes(kw) || catName.includes(kw));

          return targetIds.size > 0 ? idMatch || kwMatch : kwMatch;
        });

        setState({
          products: filtered.slice(0, limit),
          matchedCategories,
          loading: false,
        });
      })
      .catch(() => {
        if (active) {
          setState({ products: [], matchedCategories: [], loading: false });
        }
      });

    return () => {
      active = false;
    };
  }, [JSON.stringify(categoryIds), JSON.stringify(keywords), limit]);

  return state;
}
