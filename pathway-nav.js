(() => {
  const header = document.querySelector("header.topbar");
  const nav = header?.querySelector(":scope > nav");
  if (!header || !nav) return;

  const buckets = [
    {
      code: "01",
      title: "In-Situ Management",
      note: "Manage residue in the field",
      links: [["Overview", "in-situ.html"], ["CRM Machinery", "crm.html"], ["Biodecomposers", "biodecomposer.html"]],
    },
    {
      code: "02",
      title: "Ex-Situ Management",
      note: "Collect, move and convert",
      links: [["Overview", "ex-situ.html"], ["Baling and Storage", "baling-storage.html"], ["Compressed Biogas", "cbg.html"], ["Industrial Boilers", "industrial-boilers.html"], ["Paddy-Based Biochar", "biochar.html"]],
    },
    {
      code: "03",
      title: "System Enablers",
      note: "Change incentives and choices",
      links: [["Agricultural Reforms", "agri-reforms.html"], ["Behaviour Change", "behaviour-change.html"], ["Review and Monitoring", "governance-and-monitoring.html"], ["Burnt Area Methodology", "burnt-area-methodology.html"], ["Governance", "governance.html"]],
    },
  ];

  const currentFile = location.pathname.split("/").pop() || "index.html";
  const bucketMarkup = buckets.map((bucket) => {
    const links = bucket.links.map(([label, href]) => {
      const targetFile = href.split("#")[0];
      const current = targetFile === currentFile ? ' aria-current="page"' : "";
      return `<a href="${href}"${current}><span>${label}</span></a>`;
    }).join("");
    return `<details class="pathway-bucket"><summary><b>${bucket.code}</b><span><strong>${bucket.title}</strong><small>${bucket.note}</small></span><i aria-hidden="true">›</i></summary><div class="pathway-submenu">${links}</div></details>`;
  }).join("");

  nav.className = "pathway-nav";
  nav.setAttribute("aria-label", "Pathway navigation");
  nav.innerHTML = `<a href="index.html#why">The Crisis</a><a href="why-it-persists.html">Why it Persists</a><details class="pathway-menu"><summary class="pathway-trigger"><span>Pathway Library</span></summary><div class="pathway-panel"><span class="pathway-panel-label">Explore the complete framework</span>${bucketMarkup}<a class="pathway-news" href="news.html">News &amp; Reports →</a><a class="pathway-news" href="ecosystem.html">Ecosystem Partners →</a></div></details><a href="news.html"${location.pathname.endsWith("news.html")?' aria-current="page"':""}>News &amp; Reports</a><a href="ecosystem.html"${location.pathname.endsWith("ecosystem.html")?' aria-current="page"':""}>Ecosystem Partners</a>`;

  const oldCta = header.querySelector(":scope > .top-cta");
  if (oldCta) {
    oldCta.remove();
  }

  const menu = nav.querySelector(".pathway-menu");
  const bucketsEls = [...nav.querySelectorAll(".pathway-bucket")];
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const closeBuckets = (except) => bucketsEls.forEach((bucket) => {
    if (bucket !== except) bucket.removeAttribute("open");
  });

  const trigger = menu.querySelector("summary");
  trigger.addEventListener("click", (event) => {
    // On desktop the menu already opens on hover; a click should keep it open, not close it.
    if (finePointer.matches && menu.hasAttribute("open")) {
      event.preventDefault();
    }
  });

  if (finePointer.matches) {
    menu.addEventListener("mouseenter", () => menu.setAttribute("open", ""));
    menu.addEventListener("mouseleave", () => {
      if (!menu.contains(document.activeElement)) {
        menu.removeAttribute("open");
        closeBuckets();
      }
    });
    bucketsEls.forEach((bucket) => {
      bucket.addEventListener("mouseenter", () => {
        closeBuckets(bucket);
        bucket.setAttribute("open", "");
      });
    });
  }


  // Phone menu: one button opens the full menu, so no link is squeezed off screen
  if (!header.querySelector(".menu-toggle")) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "menu-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    toggle.innerHTML = "<span></span><span></span><span></span>";
    header.insertBefore(toggle, nav);
    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) header.classList.remove("nav-open");
    });
  }
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) {
      menu.removeAttribute("open");
      closeBuckets();
    }
  });

  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menu.removeAttribute("open");
      closeBuckets();
      menu.querySelector("summary")?.focus();
    }
  });
})();

// Readability floor: long body text and sources never render below a minimum size
(() => {
  const apply = () => {
    const phone = window.matchMedia("(max-width: 820px)").matches;
    const floorBody = phone ? 15 : 14.5, floorSrc = phone ? 12.5 : 12.5;
    document.querySelectorAll("main p, main li, main small, main dd, main td, main span, main figcaption, main div").forEach((el) => {
      if (el.closest("svg, header, nav, .se-stage, button")) return;
      const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
      if (own.length < 35) return;
      const cs = getComputedStyle(el);
      if (cs.textTransform === "uppercase" || cs.display === "none") return;
      if (el.dataset.fsBase === undefined) el.dataset.fsBase = parseFloat(cs.fontSize);
      const base = parseFloat(el.dataset.fsBase);
      const isSrc = /^(sources?|source:|image:|photo)/i.test(own) || /src|source|credit|caption|cap\b|note/i.test(el.className || "");
      const floor = isSrc ? floorSrc : floorBody;
      el.style.fontSize = base < floor ? floor + "px" : "";
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
  let t; window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(apply, 200); });
})();

// Section menu: a slim sticky bar listing the page's sections, highlighting the one in view
(() => {
  const main = document.querySelector("main");
  const clean = (t) => t.replace(/\s+/g, " ").trim();
  const short = (t) => { t = clean(t).split(/:\s/)[0]; if (t.length <= 42) return t; return t.slice(0, 40).replace(/\s+\S*$/, "") + "…"; };
  const slug = (t, n) => "sm-" + (clean(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || n);
  const skip = (el) => el.closest(".hero, .is-hero, .page-hero, .sources-hero, .gv-hero, [class*='hero'], .closing, .closing-band, .section-menu, header, footer, nav, .in-brief");
  const build = () => {
    if (!main || document.querySelector(".section-menu")) return;
    let items = [];
    const seen = new Set();
    main.querySelectorAll("section").forEach((sec) => {
      const num = sec.querySelector(".section-num"), name = sec.querySelector(".section-name");
      if (!num || !name || num.closest("section") !== sec || seen.has(num.textContent + name.textContent)) return;
      seen.add(num.textContent + name.textContent);
      items.push({ el: sec, num: clean(num.textContent), name: short(name.textContent) });
    });
    if (items.length === 1) {
      const subs = [...items[0].el.querySelectorAll("h3")].filter((h) => !skip(h));
      if (subs.length >= 2) items = subs.map((h, k) => ({ el: h, num: String(k + 1).padStart(2, "0"), name: short(h.textContent) }));
    }
    const fromHeadings = (sel) => [...main.querySelectorAll(sel)].filter((h) => !skip(h) && clean(h.textContent)).map((h, k) => {
      const m = clean(h.textContent).match(/^(\d{1,2})\s*(.*)$/);
      return { el: h, num: m ? m[1].padStart(2, "0") : String(k + 1).padStart(2, "0"), name: short(h.dataset.sm || (m ? m[2] : h.textContent)) };
    });
    if (items.length < 2) items = fromHeadings("h2");
    if (items.length < 2) items = fromHeadings(".gv-cat-l");
    if (items.length < 2) return;
    items.forEach((it, n) => { if (!it.el.id) it.el.id = slug(it.name, n); it.el.classList.add("sm-target"); });
    const bar = document.createElement("nav");
    bar.className = "section-menu";
    bar.setAttribute("aria-label", "On this page");
    bar.innerHTML = '<div class="container"><span class="sm-label">On this page</span><ol>' +
      items.map((it) => `<li><a href="#${it.el.id}"><span>${it.num}</span>${it.name}</a></li>`).join("") + "</ol></div><span class=\"sm-progress\" aria-hidden=\"true\"></span>";
    const firstSec = items[0].el.closest("main > section") || items[0].el.closest("section") || items[0].el;
    firstSec.parentNode.insertBefore(bar, firstSec);
    const links = [...bar.querySelectorAll("a")];
    const header = document.querySelector("header.topbar");
    const setTop = () => { bar.style.top = (header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0) + "px"; };
    setTop(); window.addEventListener("resize", setTop);
    const ol = bar.querySelector("ol");
    const mark = () => {
      const y = window.scrollY + bar.offsetHeight + (header ? header.offsetHeight : 0) + 80;
      let cur = 0;
      items.forEach((it, i) => { if (it.el.getBoundingClientRect().top + window.scrollY <= y) cur = i; });
      links.forEach((a, i) => a.classList.toggle("is-active", i === cur));
      const prog = bar.querySelector(".sm-progress");
      if (prog) { const max = document.documentElement.scrollHeight - window.innerHeight; prog.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")"; }
      const act = links[cur];
      if (act && ol.scrollWidth > ol.clientWidth) { const li = act.parentNode; ol.scrollLeft = li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2; }
    };
    let raf; window.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark); }, { passive: true });
    mark();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
