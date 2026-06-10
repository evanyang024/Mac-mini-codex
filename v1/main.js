export function initLanguageSwitcher(doc = globalThis.document) {
  if (!doc) {
    return;
  }

  const root = doc.documentElement;
  const body = doc.body;
  const copyNodes = doc.querySelectorAll("[data-copy]");
  const buttons = doc.querySelectorAll("[data-lang-btn]");
  const imageNodes = doc.querySelectorAll("[data-src-zh][data-src-en]");

  function applyLanguage(lang) {
    body.dataset.lang = lang;
    root.lang = lang === "zh" ? "zh-CN" : "en";

    for (const node of copyNodes) {
      const nextCopy = node.dataset[lang];
      if (typeof nextCopy === "string") {
        node.textContent = nextCopy;
      }
    }

    for (const node of imageNodes) {
      const nextSrc = node.dataset[`src${lang === "zh" ? "Zh" : "En"}`];
      const nextAlt = node.dataset[`alt${lang === "zh" ? "Zh" : "En"}`];

      if (typeof nextSrc === "string") {
        node.setAttribute("src", nextSrc);
      }

      if (typeof nextAlt === "string") {
        node.setAttribute("alt", nextAlt);
      }
    }

    for (const button of buttons) {
      const isActive = button.dataset.langBtn === lang;
      button.setAttribute("aria-pressed", String(isActive));
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => applyLanguage(button.dataset.langBtn));
  }

  applyLanguage(body.dataset.lang || "zh");
}

export function initSectionReveal(doc = globalThis.document) {
  if (!doc) {
    return;
  }

  doc.documentElement.classList.add("js-enabled");

  const revealNodes = doc.querySelectorAll("[data-reveal]");
  if (revealNodes.length === 0) {
    return;
  }

  if (!("IntersectionObserver" in globalThis)) {
    for (const node of revealNodes) {
      node.classList.add("is-visible");
    }
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );

  for (const node of revealNodes) {
    observer.observe(node);
  }
}

initLanguageSwitcher();
initSectionReveal();
