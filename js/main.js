/* =========================================================
   ADAPT UF – JavaScript
   ---------------------------------------------------------
   ✏️  ÄNDRA PRISER OCH TEXTER HÄR UPPE.
   Allt på sidan (produktkort, jämförelsetabell, paket,
   laddarguide och varukorg) hämtar sina priser härifrån.
   ========================================================= */

const CONFIG = {
  email: "adaptuf005@gmail.com", // ← hit skickas beställningarna
  // ✏️ Web3Forms-nyckel (gratis på https://web3forms.com, skapad med adaptuf005@gmail.com).
  // Så länge den står kvar som "DIN-WEB3FORMS-NYCKEL" öppnar knappen kundens mejlprogram istället.
  web3formsKey: "3d4e1224-667d-499a-b12b-2315b1274738",
  currency: "kr",
  swishNumber: "123 710 79 49", // ← Swish-nummer som visas i varukorgen
  swishQr: "assets/images/swish-qr.png",
  swishMaxLength: 50, // Swish tillåter max 50 tecken i meddelandet
  shippingFee: 49, // ← frakt i kronor för leverans utanför Karlskoga
};

const PRODUCTS = [
  {
    id: "adapter-30w",
    name: "Laddare 30W",
    swish: "Laddare 30W", // ← text i Swish-meddelandet
    code: "L30", // ← kortkod om meddelandet blir för långt
    type: "laddare",
    price: 149, // ← pris i kronor
    image: "assets/images/adapter-30w.png",
    badge: "Bästa vardagsladdaren",
    watt: "30W",
    laptop: false,
    short: "Kompakt dubbelladdare med snabbladdning för mobil, surfplatta och tillbehör.",
    specs: ["1× USB-C (upp till 30W)", "1× USB-A (upp till 18W)", "Ladda 2 enheter samtidigt"],
    long:
      "Den perfekta vardagsladdaren. USB-C-porten levererar upp till 30W med USB Power Delivery – tillräckligt för att snabbladda en iPhone, Android-telefon eller iPad. USB-A-porten ger upp till 18W till hörlurar, klockor och äldre kablar. Litet nog för fickan, starkt nog för hela dagen.",
    table: {
      "Max effekt": "30W",
      Portar: "1× USB-C, 1× USB-A",
      "USB-C": "Upp till 30W (Power Delivery)",
      "USB-A": "Upp till 18W (snabbladdning)",
      Kontakt: "EU-stickkontakt (230V)",
      "Passar till": "iPhone, Android, iPad, AirPods, smartklockor",
      Laptop: "Nej – välj Laddare 65W",
    },
  },
  {
    id: "adapter-65w",
    name: "Laddare 65W",
    swish: "Laddare 65W",
    code: "L65",
    type: "laddare",
    price: 199,
    image: "assets/images/adapter-65w.png",
    badge: "Laddar laptop",
    watt: "65W",
    laptop: true,
    short: "Kraftpaketet som laddar din dator, mobil och hörlurar – samtidigt.",
    specs: ["2× USB-C (upp till 65W)", "1× USB-A", "Ladda 3 enheter samtidigt"],
    long:
      "En laddare som ersätter alla andra. Med upp till 65W klarar den att ladda en MacBook eller annan USB-C-laptop i full fart. Tre portar betyder att du kan ladda dator, mobil och hörlurar på samma gång – perfekt i skolan, på jobbet och på resan.",
    table: {
      "Max effekt": "65W",
      Portar: "2× USB-C, 1× USB-A",
      "USB-C 1": "Upp till 65W (laptop)",
      "USB-C 2": "Upp till 20W",
      "USB-A": "Snabbladdning för tillbehör",
      Kontakt: "EU-stickkontakt (230V)",
      "Passar till": "Laptop, MacBook, iPhone, Android, iPad, tillbehör",
      Laptop: "Ja ✓",
    },
  },
  {
    id: "kabel-lightning",
    name: "Lightning-kabel",
    swish: "Lightning-kabel",
    code: "K-LTN",
    type: "kabel",
    price: 129,
    image: "assets/images/kabel-lightning-2m.png",
    badge: "För iPhone",
    watt: "Lightning",
    laptop: false,
    short: "USB-C till Lightning-kabel som snabbladdar din iPhone.",
    specs: ["USB-C → Lightning", "Snabbladdning med våra laddare", "2 meter lång"],
    long:
      "Två meter räckvidd betyder att du kan använda mobilen i sängen, i soffan eller på tåget medan den laddar. Kabeln har en tålig design med förstärkta kontakter som håller länge och passar både Laddare 30W och Laddare 65W.",
    table: {
      Anslutningar: "USB-C till Lightning",
      Längd: "2 meter",
      Design: "Tålig mantel med förstärkta kontakter",
      "Passar till": "iPhone 5 – iPhone 14, äldre iPad, AirPods",
      Laptop: "Nej",
    },
  },
  {
    id: "kabel-usbc",
    name: "USB-C-kabel",
    swish: "USB-C-kabel",
    code: "K-USBC",
    type: "kabel",
    price: 129,
    image: "assets/images/kabel-usbc-65w.png",
    badge: "För USB-C",
    watt: "USB-C",
    laptop: true,
    short: "USB-C till USB-C för mobil, surfplatta och laptop.",
    specs: ["USB-C → USB-C", "Mobil, surfplatta & laptop", "Passar båda våra laddare"],
    long:
      "En kabel för nästan allt med USB-C: nyare iPhone, Android-telefoner, surfplattor och laptops. Tillsammans med Laddare 65W får du en komplett laddlösning för datorn.",
    table: {
      Anslutningar: "USB-C till USB-C",
      Design: "Tålig mantel med förstärkta kontakter",
      "Passar till": "Laptop, MacBook, iPhone 15+, Android, iPad",
      Laptop: "Ja, med Laddare 65W ✓",
    },
  },
];

const BUNDLES = [
  {
    id: "paket-30w-usbc",
    name: "30W + USB-C",
    swish: "Paket 30W + USB-C",
    code: "P30-USBC",
    items: ["adapter-30w", "kabel-usbc"],
    price: 199, // ← paketpris
    desc: "För iPhone 15+, Android och surfplattor med USB-C.",
  },
  {
    id: "paket-30w-lightning",
    name: "30W + Lightning",
    swish: "Paket 30W + Lightning",
    code: "P30-LTN",
    items: ["adapter-30w", "kabel-lightning"],
    price: 199,
    desc: "Allt du behöver för att snabbladda en iPhone med Lightning.",
    featured: true,
  },
  {
    id: "paket-65w-usbc",
    name: "65W + USB-C",
    swish: "Paket 65W + USB-C",
    code: "P65-USBC",
    items: ["adapter-65w", "kabel-usbc"],
    price: 299,
    desc: "Laddar din dator – plus mobilen samtidigt.",
  },
  {
    id: "paket-65w-lightning",
    name: "65W + Lightning",
    swish: "Paket 65W + Lightning",
    code: "P65-LTN",
    items: ["adapter-65w", "kabel-lightning"],
    price: 299,
    desc: "Kraftfull laddare med tre portar och kabel till din iPhone.",
  },
];

/* Laddarguiden: vilka produkter rekommenderas för varje enhet */
const GUIDE = {
  "iphone-lightning": {
    title: "iPhone med Lightning",
    text: "För iPhone 14 och äldre. Snabbladda till runt hälften på cirka en halvtimme.",
    items: ["adapter-30w", "kabel-lightning"],
    tip: "Vill du även kunna ladda en dator? Byt till Laddare 65W.",
  },
  "usbc-phone": {
    title: "iPhone 15+ eller Android",
    text: "Mobiler med USB-C. 30W räcker gott för full snabbladdning.",
    items: ["adapter-30w", "kabel-usbc"],
    tip: "USB-C-kabeln fungerar även till din laptop ihop med Laddare 65W.",
  },
  tablet: {
    title: "iPad eller surfplatta",
    text: "Surfplattor med USB-C laddar snabbt med 30W. Har du en äldre iPad med Lightning – välj Lightning-kabeln istället.",
    items: ["adapter-30w", "kabel-usbc"],
    tip: "Äldre iPad med Lightning-port? Byt kabeln mot Lightning-kabeln.",
  },
  laptop: {
    title: "Laptop eller MacBook",
    text: "Datorer behöver mer kraft. Här krävs Laddare 65W tillsammans med USB-C-kabeln.",
    items: ["adapter-65w", "kabel-usbc"],
    tip: "Använd port C1 på laddaren för full 65W till datorn.",
  },
  multi: {
    title: "Flera enheter samtidigt",
    text: "Tre portar i en laddare: dator, mobil och hörlurar på samma gång.",
    items: ["adapter-65w", "kabel-usbc", "kabel-lightning"],
    tip: "När flera portar används delas effekten mellan enheterna.",
  },
};

/* =========================================================
   Hjälpfunktioner
   ========================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const fmt = (n) => `${n.toLocaleString("sv-SE")} ${CONFIG.currency}`;
const byId = (id) => PRODUCTS.find((p) => p.id === id) || BUNDLES.find((b) => b.id === id);
const sumOf = (ids) => ids.reduce((s, id) => s + byId(id).price, 0);

const ICON_PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const ICON_ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICON_INFO = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>';

/* =========================================================
   Rendera produkter, paket och priser
   ========================================================= */
function renderProducts() {
  $("#products").innerHTML = PRODUCTS.map(
    (p, i) => `
    <article class="product reveal" style="--d:${i}" data-type="${p.type}" data-laptop="${p.laptop}">
      <div class="product__media" data-open="${p.id}" role="button" tabindex="0" aria-label="Visa detaljer om ${p.name}">
        <span class="badge ${p.laptop ? "" : "badge--light"}">${p.badge}</span>
        <span class="product__watt">${p.watt}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product__body">
        <span class="product__type">${p.type === "laddare" ? "Laddare" : "Kabel"}</span>
        <h3>${p.name}</h3>
        <p class="product__desc">${p.short}</p>
        <ul class="product__specs">${p.specs.map((s) => `<li>${s}</li>`).join("")}</ul>
        <div class="product__foot">
          <span class="price">${fmt(p.price)}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Lägg ${p.name} i varukorgen">${ICON_PLUS}</button>
        </div>
        <button class="more-btn" data-open="${p.id}">Läs mer &amp; specifikationer</button>
      </div>
    </article>`
  ).join("");
}

function renderBundles() {
  $("#bundles").innerHTML = BUNDLES.map((b, i) => {
    const full = sumOf(b.items);
    return `
    <article class="bundle reveal ${b.featured ? "bundle--featured" : ""}" style="--d:${i}">
      ${b.featured ? '<span class="badge">★ Mest populär</span>' : ""}
      <div class="bundle__imgs">${b.items.map((id) => `<img src="${byId(id).image}" alt="" loading="lazy" />`).join("")}</div>
      <h3>${b.name}</h3>
      <p class="bundle__desc">${b.desc}</p>
      <ul class="bundle__list">${b.items.map((id) => `<li>${byId(id).name}</li>`).join("")}</ul>
      <div class="bundle__price">
        <strong>${fmt(b.price)}</strong><s>${fmt(full)}</s>
        <span class="save">Spara ${fmt(full - b.price)}</span>
      </div>
      <button class="btn btn--light btn--block" data-add="${b.id}">Lägg i varukorgen ${ICON_ARROW}</button>
    </article>`;
  }).join("");
}

function renderComparePrices() {
  $$("[data-price]").forEach((td) => (td.textContent = fmt(byId(td.dataset.price).price)));
}

/* =========================================================
   Produktfilter
   ========================================================= */
function initFilters() {
  $$(".filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
      const f = btn.dataset.filter;
      $$(".product").forEach((card) => {
        const show =
          f === "alla" || card.dataset.type === f || (f === "laptop" && card.dataset.laptop === "true");
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.animate(
            [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
            { duration: 450, easing: "cubic-bezier(.22,1,.36,1)" }
          );
        }
      });
    })
  );
}

/* =========================================================
   Produktmodal
   ========================================================= */
let lastFocus = null;
function openModal(id) {
  const p = byId(id);
  if (!p || !p.table) return;
  lastFocus = document.activeElement;
  $("#modalContent").innerHTML = `
    <div class="modal__media"><img src="${p.image}" alt="${p.name}" /></div>
    <div class="modal__info">
      <span class="eyebrow">${p.type === "laddare" ? "Laddare" : "Kabel"} · ${p.watt}</span>
      <h3>${p.name}</h3>
      <p>${p.long}</p>
      <table class="spec-table">
        ${Object.entries(p.table).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}
      </table>
      <div class="modal__buy">
        <span class="price">${fmt(p.price)}</span>
        <button class="btn btn--light" data-add="${p.id}">Lägg i varukorgen ${ICON_ARROW}</button>
      </div>
    </div>`;
  $("#modal").classList.add("is-open");
  $("#modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("#modalClose").focus();
}
function closeModal() {
  $("#modal").classList.remove("is-open");
  $("#modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

/* =========================================================
   Varukorg (sparas i webbläsaren)
   ========================================================= */
let cart = {};
try { cart = JSON.parse(localStorage.getItem("adapt-cart")) || {}; } catch (e) { cart = {}; }
const saveCart = () => { try { localStorage.setItem("adapt-cart", JSON.stringify(cart)); } catch (e) {} };

function addToCart(id, btn) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
  const count = $("#cartCount");
  count.classList.remove("bump"); void count.offsetWidth; count.classList.add("bump");
  if (btn && btn.classList.contains("add-btn")) {
    btn.classList.remove("added"); void btn.offsetWidth; btn.classList.add("added");
  }
  toast(`${byId(id).name} lades i varukorgen`);
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}

let checkoutStep = false; // false = varukorg, true = betala med Swish

function cartIds() { return Object.keys(cart).filter(byId); }
function cartSubtotal() { return cartIds().reduce((s, id) => s + cart[id] * byId(id).price, 0); }
/* Frakt: gratis i Karlskoga, CONFIG.shippingFee utanför Karlskoga */
function shippingCost() { return cartIds().length && buyer.delivery === "utanfor" ? CONFIG.shippingFee : 0; }
function cartTotal() { return cartSubtotal() + shippingCost(); }
function deliveryLabel() {
  return buyer.delivery === "utanfor"
    ? `Utanför Karlskoga (frakt ${fmt(CONFIG.shippingFee)})`
    : buyer.delivery === "karlskoga" ? "I Karlskoga (fri leverans)" : "";
}

/* Texten köparen ska skriva i Swish-meddelandet.
   Blir den längre än Swish tillåter används kortkoderna istället. */
function swishMessage() {
  const build = (key, sep) =>
    cartIds().map((id) => (cart[id] > 1 ? `${cart[id]} st ${byId(id)[key]}` : byId(id)[key])).join(sep);
  const full = build("swish", ", ");
  if (full.length <= CONFIG.swishMaxLength) return { text: full, short: false };
  const short = cartIds().map((id) => (cart[id] > 1 ? `${cart[id]}x${byId(id).code}` : byId(id).code)).join(" ");
  return { text: short, short: true, tooLong: short.length > CONFIG.swishMaxLength };
}

function renderCart() {
  const ids = cartIds();
  const count = ids.reduce((s, id) => s + cart[id], 0);
  const total = cartTotal();
  $("#cartCount").textContent = count;
  $("#cartCount").classList.toggle("has-items", count > 0);
  $("#cartTotal").textContent = fmt(total);
  $("#cartSubtotal").textContent = fmt(cartSubtotal());
  $("#cartShipping").textContent = !buyer.delivery ? "Välj nedan" : fmt(shippingCost());
  $("#delivery").hidden = count === 0;
  document.querySelectorAll("#delivery input").forEach((r) => (r.checked = r.value === buyer.delivery));
  $("#deliveryHint").hidden = !!buyer.delivery;
  if (count === 0) checkoutStep = false;
  $("#checkout").hidden = checkoutStep;
  $("#checkoutBack").hidden = !checkoutStep;
  const blocked = count === 0 || !buyer.delivery;
  $("#checkout").disabled = blocked;
  $("#checkout").style.opacity = blocked ? 0.4 : 1;
  $("#cart .drawer__head h3").textContent = checkoutStep ? "Betala med Swish" : "Varukorg";

  if (checkoutStep) return renderPayment(total);

  $("#cartItems").innerHTML = ids.length
    ? ids.map((id) => {
        const p = byId(id);
        const img = p.image || byId(p.items[0]).image;
        return `
        <div class="cart-item">
          <img src="${img}" alt="" />
          <div>
            <strong>${p.items ? `Paket ${p.name}` : p.name}</strong>
            <small>${fmt(p.price)} / st</small>
            <div class="qty">
              <button data-qty="${id}" data-delta="-1" aria-label="Minska antal">−</button>
              <span>${cart[id]}</span>
              <button data-qty="${id}" data-delta="1" aria-label="Öka antal">+</button>
            </div>
          </div>
          <span class="cart-item__price">${fmt(p.price * cart[id])}</span>
        </div>`;
      }).join("")
    : `<div class="cart-empty"><svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>Varukorgen är tom</div>`;
}

/* Kundens namn och adress till beställningsmejlet (sparas i webbläsaren) */
let buyer = { name: "", email: "", address: "", delivery: "" }; // delivery: "karlskoga" | "utanfor"
let orderState = "idle"; // idle | sending | sent | error
try { buyer = { ...buyer, ...JSON.parse(localStorage.getItem("adapt-buyer") || "{}") }; } catch (e) {}
const saveBuyer = () => { try { localStorage.setItem("adapt-buyer", JSON.stringify(buyer)); } catch (e) {} };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* Texten i beställningsmejlet: produkter, antal, totalsumma, namn och adress */
function orderEmail() {
  const lines = cartIds().map((id) => {
    const p = byId(id);
    return `- ${cart[id]} st ${p.items ? `Paket ${p.name}` : p.name} (${fmt(p.price * cart[id])})`;
  });
  const name = buyer.name.trim();
  const address = buyer.address.trim();
  const subject = `Beställning Adapt UF${name ? ` – ${name}` : ""}`;
  const body = [
    "Hej Adapt UF!",
    "",
    "Här är min beställning:",
    ...lines,
    "",
    `Leverans: ${deliveryLabel()}`,
    `Frakt: ${fmt(shippingCost())}`,
    `Totalt: ${fmt(cartTotal())} (betalt med Swish)`,
    `Swish-meddelande: ${swishMessage().text}`,
    "",
    `Namn: ${name || "[skriv ditt namn]"}`,
    ...(buyer.email.trim() ? [`E-post: ${buyer.email.trim()}`] : []),
    "Leveransadress:",
    address || "[gatuadress, postnummer och ort]",
    "",
    "Hälsningar",
    name || "",
  ].join("\n");
  return { subject, body, text: `Ämne: ${subject}\n\n${body}` };
}

function mailtoLink() {
  const m = orderEmail();
  return `mailto:${CONFIG.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
}

function updateMailLink() {
  const a = $("#orderMail");
  if (a) a.href = mailtoLink();
  const c = $("#orderCopy");
  if (c) c.dataset.copy = orderEmail().text;
}

const hasFormKey = () => CONFIG.web3formsKey && !CONFIG.web3formsKey.startsWith("DIN-");

/* Skickar beställningen automatiskt till CONFIG.email via Web3Forms */
async function sendOrder() {
  const form = $("#orderForm");
  if (!form.reportValidity()) return;
  if (!hasFormKey()) { window.location.href = mailtoLink(); return; }
  if (form.elements.botcheck.checked) return; // skräppostfälla
  const m = orderEmail();
  orderState = "sending";
  renderOrderStatus();
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: CONFIG.web3formsKey,
        subject: m.subject,
        from_name: "Adapt UF webbshop",
        replyto: buyer.email.trim(),
        Namn: buyer.name.trim(),
        "E-post": buyer.email.trim(),
        Leveransadress: buyer.address.trim(),
        Beställning: cartIds().map((id) => `${cart[id]} st ${byId(id).items ? `Paket ${byId(id).name}` : byId(id).name} (${fmt(byId(id).price * cart[id])})`).join("\n"),
        Leverans: deliveryLabel(),
        Frakt: fmt(shippingCost()),
        Totalt: fmt(cartTotal()),
        "Swish-meddelande": swishMessage().text,
      }),
    });
    const data = await res.json().catch(() => ({}));
    orderState = res.ok && data.success ? "sent" : "error";
  } catch (e) {
    orderState = "error";
  }
  renderOrderStatus();
}

function renderOrderStatus() {
  const btn = $("#orderSend");
  const box = $("#orderStatus");
  if (!btn || !box) return;
  btn.disabled = orderState === "sending" || orderState === "sent";
  btn.textContent = { sending: "Skickar …", sent: "Beställningen är skickad ✓" }[orderState] || "Skicka beställning";
  $("#orderForm").classList.toggle("is-sent", orderState === "sent");
  box.hidden = orderState === "idle" || orderState === "sending";
  box.className = `pay__status pay__status--${orderState}`;
  box.innerHTML = orderState === "sent"
    ? `<strong>Tack ${esc(buyer.name.trim().split(" ")[0])}!</strong> Vi har fått din beställning. Glöm inte att Swisha om du inte redan har gjort det. Vi hör av oss om leveransen till ${esc(buyer.email.trim())}.`
    : `<strong>Det gick inte att skicka.</strong> Kontrollera din uppkoppling och försök igen, eller <a href="${mailtoLink()}">mejla beställningen</a> själv till ${CONFIG.email}.`;
}

function renderPayment(total) {
  const msg = swishMessage();
  const legend = msg.short
    ? `<p class="pay__hint">Förkortningar: ${cartIds().map((id) => `${byId(id).code} = ${byId(id).swish}`).join(", ")}.</p>`
    : "";
  const tooLong = msg.tooLong
    ? `<p class="pay__warn">Beställningen får inte plats i Swish-meddelandet. Swisha beloppet och mejla din beställning till <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.</p>`
    : "";
  $("#cartItems").innerHTML = `
    <div class="pay">
      <ol class="pay__steps">
        <li>
          <span class="pay__num">1</span>
          <div>
            <strong>Öppna Swish och betala till</strong>
            <div class="pay__copy">
              <span class="pay__value">${CONFIG.swishNumber}</span>
              <button class="copy-btn" data-copy="${CONFIG.swishNumber.replace(/\s/g, "")}">Kopiera</button>
            </div>
            <img class="pay__qr" src="${CONFIG.swishQr}" alt="Swish QR-kod till Adapt UF, ${CONFIG.swishNumber}" />
            <small>Mottagare: Adapt UF. Skanna QR-koden om du handlar från datorn.</small>
          </div>
        </li>
        <li>
          <span class="pay__num">2</span>
          <div>
            <strong>Belopp</strong>
            <div class="pay__copy">
              <span class="pay__value">${fmt(total)}</span>
              <button class="copy-btn" data-copy="${total}">Kopiera</button>
            </div>
            <small>${shippingCost() ? `Varor ${fmt(cartSubtotal())} + frakt ${fmt(shippingCost())} (leverans utanför Karlskoga).` : "Fri leverans i Karlskoga."}</small>
          </div>
        </li>
        <li class="pay__important">
          <span class="pay__num">3</span>
          <div>
            <strong>Skriv exakt detta i Swish-meddelandet</strong>
            <div class="pay__message">
              <code>${msg.text}</code>
              <button class="copy-btn copy-btn--dark" data-copy="${msg.text}">Kopiera</button>
            </div>
            ${legend}
            <p class="pay__hint">Meddelandet är obligatoriskt. Utan det kan vi inte se vad du har beställt.</p>
            ${tooLong}
          </div>
        </li>
        <li class="pay__important">
          <span class="pay__num">4</span>
          <div>
            <strong>Skicka din beställning till oss</strong>
            <p class="pay__hint pay__hint--top">Fyll i namn, e-post och leveransadress. Vi får din beställning direkt och hör av oss om leveransen.</p>
            <form class="pay__form" id="orderForm" novalidate>
              <label>Namn
                <input type="text" id="buyerName" name="name" required autocomplete="name" placeholder="För- och efternamn" value="${esc(buyer.name)}" />
              </label>
              <label>E-post
                <input type="email" id="buyerEmail" name="email" required autocomplete="email" placeholder="namn@exempel.se" value="${esc(buyer.email)}" />
              </label>
              <label>Leveransadress
                <textarea id="buyerAddress" name="address" rows="2" required autocomplete="street-address" placeholder="Gatuadress, postnummer och ort">${esc(buyer.address)}</textarea>
              </label>
              <input type="checkbox" name="botcheck" class="pay__botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <button type="submit" class="btn btn--light btn--block" id="orderSend">Skicka beställning</button>
            </form>
            <p class="pay__status" id="orderStatus" role="status" aria-live="polite" hidden></p>
            <details class="pay__fallback">
              <summary>Vill du hellre mejla själv?</summary>
              <p class="pay__hint"><a id="orderMail" href="${mailtoLink()}">Öppna ett färdigt mejl</a>, eller kopiera beställningen och skicka den till
                <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.
              </p>
            <div class="pay__copy-row">
              <button class="copy-btn" id="orderCopy" data-copy="${esc(orderEmail().text)}">Kopiera beställningen</button>
              <button class="copy-btn" data-copy="${CONFIG.email}">Kopiera adress</button>
            </div>
            </details>
          </div>
        </li>
      </ol>
      <p class="small">Vi behandlar din beställning när vi har fått både Swish-betalningen och dina uppgifter. Därefter kontaktar vi dig om leverans. Frågor? Mejla <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.</p>
    </div>`;
  renderOrderStatus();
}

function toggleCart(open) {
  // Efter en skickad beställning töms varukorgen när den stängs
  if (!open && orderState === "sent") {
    cart = {};
    saveCart();
    orderState = "idle";
    checkoutStep = false;
    renderCart();
  }
  $("#cart").classList.toggle("is-open", open);
  $("#cart").setAttribute("aria-hidden", String(!open));
  $("#overlay").classList.toggle("is-open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

function setCheckout(step) {
  if (step && !cartIds().length) return;
  checkoutStep = step;
  renderCart();
  $("#cartItems").scrollTop = 0;
}

function copyText(text, btn) {
  const done = () => {
    const old = btn.textContent;
    btn.textContent = "Kopierat ✓";
    setTimeout(() => (btn.textContent = old), 1600);
  };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => toast("Kunde inte kopiera – markera texten istället"));
  else toast("Kunde inte kopiera – markera texten istället");
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
}

/* =========================================================
   Laddarguide
   ========================================================= */
function renderGuide(key) {
  const g = GUIDE[key];
  const total = sumOf(g.items);
  const bundle = BUNDLES.find((b) => b.items.length === g.items.length && g.items.every((i) => b.items.includes(i)));
  const price = bundle ? bundle.price : total;
  const addIds = bundle ? [bundle.id] : g.items;

  $("#guideResult").innerHTML = `
    <p class="eyebrow">Vi rekommenderar</p>
    <h3>${g.title}</h3>
    <p>${g.text}</p>
    <div class="rec">
      ${g.items.map((id) => {
        const p = byId(id);
        return `<div class="rec__item"><img src="${p.image}" alt="" /><div><strong>${p.name}</strong><span>${p.specs[0]}</span></div><span class="rec__price">${fmt(p.price)}</span></div>`;
      }).join("")}
    </div>
    <div class="guide__total">
      <div>
        <small>${bundle ? `Som paket (${bundle.name})` : "Totalt"}</small>
        <strong>${fmt(price)}</strong> ${bundle ? `<s class="small">${fmt(total)}</s>` : ""}
      </div>
      <button class="btn btn--light" data-add-many="${addIds.join(",")}">Lägg i varukorgen ${ICON_ARROW}</button>
    </div>
    <p class="guide__tip">${ICON_INFO}<span>${g.tip}</span></p>`;
}

function initGuide() {
  $$(".device").forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".device").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-checked", String(b === btn));
      });
      renderGuide(btn.dataset.device);
    })
  );
  renderGuide("iphone-lightning");
}

/* =========================================================
   Animationer
   ========================================================= */

// Ord som byts i rubriken
function initRotator() {
  const words = ["laptop.", "iPhone.", "iPad.", "Android.", "AirPods.", "vardag."];
  const el = $("#rotator");
  let i = 0;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.classList.remove("out");
      el.classList.add("in-start");
      void el.offsetWidth;
      el.classList.remove("in-start");
    }, 450);
  }, 2600);
}

// Siffror som räknar upp
function countUp(el) {
  const to = +el.dataset.to;
  const dur = 1400;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Element som tonas in när man scrollar
function initReveal() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        $$(".count", e.target).forEach(countUp);
        if (e.target.classList.contains("count")) countUp(e.target);
        io.unobserve(e.target);
      }),
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal, .watt").forEach((el) => io.observe(el));
  // Hero-siffrorna startar direkt
  setTimeout(() => $$(".hero .count").forEach(countUp), 700);
}

// Navigering, scroll-progress och aktiv länk
function initScroll() {
  const nav = $(".nav");
  const bar = $(".scroll-progress span");
  const links = $$(".nav__links a");
  const sections = links.map((a) => $(a.getAttribute("href")));

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 20);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) current = i; });
    links.forEach((a, i) => a.classList.toggle("is-active", i === current));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// Produktkorten i hero rör sig lite med musen
function initParallax() {
  const visual = $(".hero__visual");
  if (!visual || window.matchMedia("(pointer: coarse)").matches) return;
  const cards = $$(".float-card", visual);
  window.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    cards.forEach((c) => {
      const d = +c.dataset.depth;
      c.style.transform = `translate(${x * d}px, ${y * d}px)`;
    });
  });
}

/* =========================================================
   Meny, formulär och klick
   ========================================================= */
function initMenu() {
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  burger.addEventListener("click", () => {
    const open = !menu.classList.contains("is-open");
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", menu).forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    })
  );
}

function initClicks() {
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    const addMany = e.target.closest("[data-add-many]");
    const open = e.target.closest("[data-open]");
    const qty = e.target.closest("[data-qty]");
    const copy = e.target.closest("[data-copy]");

    if (add) return addToCart(add.dataset.add, add);
    if (addMany) {
      addMany.dataset.addMany.split(",").forEach((id) => addToCart(id));
      return;
    }
    if (open) return openModal(open.dataset.open);
    if (qty) return changeQty(qty.dataset.qty, +qty.dataset.delta);
    if (copy) return copyText(copy.dataset.copy, copy);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); toggleCart(false); }
    if (e.key === "Enter" && e.target.matches(".product__media")) openModal(e.target.dataset.open);
  });

  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
  $("#modalClose").addEventListener("click", closeModal);
  $("#cartOpen").addEventListener("click", () => toggleCart(true));
  $("#cartClose").addEventListener("click", () => toggleCart(false));
  $("#overlay").addEventListener("click", () => toggleCart(false));
  $("#checkout").addEventListener("click", () => setCheckout(true));
  $("#delivery").addEventListener("change", (e) => {
    if (e.target.name !== "delivery") return;
    buyer.delivery = e.target.value;
    saveBuyer();
    renderCart();
  });
  $("#checkoutBack").addEventListener("click", () => setCheckout(false));
  $("#cartItems").addEventListener("input", (e) => {
    if (e.target.id === "buyerName") buyer.name = e.target.value;
    else if (e.target.id === "buyerAddress") buyer.address = e.target.value;
    else if (e.target.id === "buyerEmail") buyer.email = e.target.value;
    else return;
    saveBuyer();
    updateMailLink();
    if (orderState === "error") { orderState = "idle"; renderOrderStatus(); }
  });
  $("#cartItems").addEventListener("submit", (e) => {
    if (e.target.id !== "orderForm") return;
    e.preventDefault();
    sendOrder();
  });
}

/* =========================================================
   Start
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  renderProducts();
  renderBundles();
  renderComparePrices();
  renderCart();
  initFilters();
  initGuide();
  initRotator();
  initReveal();
  initScroll();
  initParallax();
  initMenu();
  initClicks();
});
