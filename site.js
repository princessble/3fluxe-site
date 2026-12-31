/* ==========================================================
   3Fluxe site behaviour. You shouldn't need to edit this file:
   product text and prices live in products.js.
   ========================================================== */
(function () {
  var NUMBER = (typeof WHATSAPP_NUMBER !== "undefined" && WHATSAPP_NUMBER) || "353894222652";
  var LIST = (typeof PRODUCTS !== "undefined" && PRODUCTS) || [];
  var INCLUDES = (typeof JEWELLERY_INCLUDES !== "undefined") ? JEWELLERY_INCLUDES : "";
  var BAG_KEY = "3fluxe-bag";

  /* ---------- helpers ---------- */
  function waLink(msg) { return "https://wa.me/" + NUMBER + (msg ? "?text=" + encodeURIComponent(msg) : ""); }
  function money(n) { return "€" + (Number(n) % 1 ? Number(n).toFixed(2) : String(Number(n))); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function find(id) { for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i]; return null; }
  function link(p) { return "product.html#" + p.id; }
  function fromPrice(p) {
    if (p.sizes && p.sizes.length) {
      var min = Math.min.apply(null, p.sizes.map(function (s) { return s.price; }));
      return "From " + money(min);
    }
    return p.price != null && p.price !== "" ? money(p.price) : "Price on request";
  }
  var waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z"/></svg>';

  /* ---------- bag (kept in this browser) ---------- */
  function readBag() {
    try { var b = JSON.parse(localStorage.getItem(BAG_KEY) || "[]"); return Array.isArray(b) ? b : []; }
    catch (e) { return []; }
  }
  var memoryBag = readBag();
  function saveBag(b) {
    memoryBag = b;
    try { localStorage.setItem(BAG_KEY, JSON.stringify(b)); } catch (e) {}
    showCount();
  }
  function showCount() {
    var n = memoryBag.reduce(function (t, i) { return t + i.qty; }, 0);
    document.querySelectorAll("[data-bag-count]").forEach(function (c) { c.textContent = n; });
  }
  function unitPrice(item) {
    var p = find(item.id); if (!p) return 0;
    if (p.sizes) { var s = p.sizes.filter(function (x) { return x.uk === item.size; })[0]; return s ? s.price : 0; }
    return Number(p.price) || 0;
  }
  function addToBag(id, size) {
    var b = memoryBag.slice(), hit = b.filter(function (i) { return i.id === id && (i.size || "") === (size || ""); })[0];
    if (hit) hit.qty += 1; else b.push({ id: id, size: size || "", qty: 1 });
    saveBag(b);
    var p = find(id);
    toast((p ? p.name : "Item") + (size ? ", UK " + size : "") + " added to your bag");
  }
  function toast(text) {
    var t = document.querySelector(".toast");
    if (!t) { t = el("div", "toast"); t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = "";
    t.appendChild(document.createTextNode(text + " · "));
    var a = el("a", null, "View bag"); a.href = "bag.html"; t.appendChild(a);
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.classList.remove("show"); }, 4000);
  }

  /* ---------- photos: use the first file that exists ---------- */
  function showPhoto(figure, photos, onPick) {
    var img = figure.querySelector("img") || figure.appendChild(el("img"));
    var i = 0;
    function next() {
      if (i >= photos.length) { figure.classList.add("missing"); return; }
      var ph = photos[i++];
      var test = new Image();
      test.onload = function () {
        img.src = ph.src; img.alt = ph.caption || "";
        figure.classList.remove("missing");
        var tag = figure.querySelector(".photo-tag");
        if (tag) tag.remove();
        if (ph.label) figure.appendChild(el("span", "photo-tag", ph.caption));
        if (onPick) onPick(ph);
      };
      test.onerror = next;
      test.src = ph.src;
    }
    next();
  }

  /* ---------- WhatsApp order message ----------
     Uses orderName from products.js if given, otherwise the product name
     ("jewellery set" is added for the jewellery collection). */
  function orderMessage(p, size, price) {
    if (p.code) {
      return "Hi 3Fluxe, I’d like to order " + (p.orderName || p.name) + " (" + p.code + ")" +
        (price ? " for " + price : "") + ". Is it available, and how much is delivery to [town/country]?";
    }
    var name = p.orderName || (p.collection === "jewellery" ? p.name + " jewellery set" : p.name);
    return "Hi 3Fluxe, I’d like to order the " + name + (size ? " in UK size " + size : "") +
      (price ? " for " + price : "") + ". Is it available, and how much is delivery to [town/country]?";
  }

  /* ---------- buttons ---------- */
  function buyButton(p, size, wide) {
    var cls = "btn" + (wide ? " block" : "");
    if (p.status === "coming-soon") {
      var b = el("button", cls + " soon", "Coming soon"); b.type = "button"; b.disabled = true; return b;
    }
    if (p.status === "available") {
      if (p.sizes && !size) {
        var c = el("a", cls, "Choose a size"); c.href = link(p); return c;
      }
      var s = p.sizes ? p.sizes.filter(function (x) { return x.uk === size; })[0] : null;
      var price = s ? money(s.price) : (p.price != null && p.price !== "" ? money(p.price) : "");
      var o = el("a", cls);
      o.href = waLink(orderMessage(p, size, price));
      o.target = "_blank"; o.rel = "noopener";
      o.innerHTML = waIcon; o.appendChild(document.createTextNode("Order on WhatsApp"));
      return o;
    }
    var w = el("a", cls); w.href = waLink("Hi 3Fluxe, I'd like to ask about the " + p.name + ". Is it available?");
    w.target = "_blank"; w.rel = "noopener";
    w.innerHTML = waIcon; w.appendChild(document.createTextNode("Ask about this piece"));
    return w;
  }

  /* ---------- product cards (homepage, catalogue, jewellery) ---------- */
  function card(p) {
    var c = el("article", "card");
    var a = el("a", "card-photo"); a.href = link(p); a.setAttribute("aria-label", p.name);
    var fig = el("figure", "photo contain"); a.appendChild(fig); c.appendChild(a);
    showPhoto(fig, p.photos || []);
    var body = el("div", "card-body");
    var h = el("h3"); var hl = el("a", null, p.name); hl.href = link(p); h.appendChild(hl); body.appendChild(h);
    if (p.code) body.appendChild(el("p", "card-code", p.code));
    var line = el("p", "card-price", fromPrice(p));
    if (p.status === "coming-soon") line.appendChild(el("span", "pill", "Coming soon"));
    body.appendChild(line);
    var summary = p.summary || (p.code ? p.description : "");
    if (summary) body.appendChild(el("p", "card-summary", summary));
    body.appendChild(buyButton(p, null, true));
    c.appendChild(body);
    return c;
  }
  document.querySelectorAll("[data-products]").forEach(function (grid) {
    var key = grid.getAttribute("data-products");
    var items = LIST.filter(function (p) {
      if (key === "ready") return p.readyToOrder;
      if (key === "jewellery") return p.collection === "jewellery";
      if (key === "necklaces") return p.collection === "necklaces";
      return p.category === key;
    });
    var limit = Number(grid.getAttribute("data-limit")) || items.length;
    items.slice(0, limit).forEach(function (p) { grid.appendChild(card(p)); });
    if (!items.length) {
      var e = el("p", "empty-group", "New pieces are on the sewing table. ");
      var q = el("a", null, "Ask what’s coming on WhatsApp"); q.href = waLink("Hi 3Fluxe, what's coming in " + key + "?");
      q.target = "_blank"; q.rel = "noopener"; e.appendChild(q); grid.replaceWith(e);
    }
  });
  document.querySelectorAll("[data-jewellery-intro]").forEach(function (n) {
    if (typeof JEWELLERY_INTRO !== "undefined") n.textContent = JEWELLERY_INTRO;
  });

  /* ---------- customer reviews ---------- */
  var reviewGrid = document.querySelector("[data-reviews]");
  if (reviewGrid && typeof REVIEWS !== "undefined") {
    REVIEWS.forEach(function (r) {
      var c = el("figure", "review");
      var h = el("h3");
      if (r.link && find(r.link)) { var a = el("a", null, r.product); a.href = "product.html#" + r.link; h.appendChild(a); }
      else h.textContent = r.product;
      c.appendChild(h);
      var q = el("blockquote"); q.appendChild(el("p", null, "“" + r.text + "”")); c.appendChild(q);
      c.appendChild(el("figcaption", null, r.name));
      reviewGrid.appendChild(c);
    });
  }

  /* ---------- product page ---------- */
  var root = document.getElementById("product-root");
  function renderProduct() {
    if (!root) return;
    var id = decodeURIComponent((location.hash || "").slice(1));
    var p = find(id);
    root.innerHTML = "";
    var oldBar = document.querySelector(".buybar"); if (oldBar) oldBar.remove();
    if (!p) {
      var nf = el("div", "notfound");
      nf.appendChild(el("h1", null, "Choose a piece"));
      var back = el("a", "btn", "View product catalogue"); back.href = "catalogue.html";
      nf.appendChild(el("p", "lede", "This product link didn’t open a piece.")); nf.appendChild(back);
      root.appendChild(nf); return;
    }
    document.title = p.pageTitle || (p.name + " | 3Fluxe");
    var crumb = document.getElementById("crumb");
    if (crumb) crumb.textContent = p.collection === "jewellery" ? "Coconut Shell & Ankara Jewellery" : p.collection === "necklaces" ? "The Ankara Necklace Collection" : p.category;
    var crumbLink = document.getElementById("crumb-link");
    if (crumbLink) crumbLink.href = p.collection === "jewellery" ? "jewellery.html" : p.collection === "necklaces" ? "jewellery.html#necklaces" : "catalogue.html";

    var wrap = el("div", "pdp");
    /* gallery */
    var gal = el("div", "gallery");
    var main = el("figure", "photo contain tall"); main.appendChild(el("img"));
    var cap = el("p", "photo-caption");
    var thumbs = el("div", "thumbs");
    gal.appendChild(main); gal.appendChild(cap); gal.appendChild(thumbs);
    var available = [];
    function select(i) {
      var ph = available[i]; if (!ph) return;
      showPhoto(main, [ph]); cap.textContent = ph.label ? "" : (ph.caption || "");
      thumbs.querySelectorAll("button").forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); });
    }
    (p.photos || []).forEach(function (ph) {
      var t = new Image();
      t.onload = function () {
        available.push(ph);
        available.sort(function (a, b) { return p.photos.indexOf(a) - p.photos.indexOf(b); });
        thumbs.innerHTML = "";
        if (available.length > 1) available.forEach(function (x, j) {
          var b = el("button", "thumb"); b.type = "button"; b.setAttribute("aria-label", "Show " + (x.caption || "photo " + (j + 1)));
          var im = el("img"); im.src = x.src; im.alt = ""; b.appendChild(im);
          b.addEventListener("click", function () { select(j); });
          thumbs.appendChild(b);
        });
        select(0);
      };
      t.src = ph.src;
    });
    if (!(p.photos || []).length) main.classList.add("missing");

    /* info */
    var info = el("div", "info");
    info.appendChild(el("p", "eyebrow", (p.brand || "3Fluxe") + " · " + (p.collection === "jewellery" ? "Jewellery" : p.collection === "necklaces" ? "Ankara Necklace Collection" : p.category) + (p.code ? " · " + p.code : "")));
    var head = el("div", "title-row");
    head.appendChild(el("h1", null, p.name));
    var priceEl = el("p", "pdp-price", fromPrice(p));
    head.appendChild(priceEl);
    info.appendChild(head);
    if (p.status === "coming-soon") info.appendChild(el("p", "pill", "Coming soon"));
    info.appendChild(el("p", "pdp-desc", p.description || p.summary || ""));
    if (p.collection === "jewellery" && INCLUDES) info.appendChild(el("p", "includes", INCLUDES));

    var chosen = null;
    var buyArea = el("div", "buy");
    var barBtnSlot = el("div");
    function refreshBuy() {
      buyArea.innerHTML = ""; barBtnSlot.innerHTML = "";
      if (p.sizes && p.status === "available" && !chosen) {
        var s = el("button", "btn block", "Select a size"); s.type = "button"; s.disabled = true; buyArea.appendChild(s);
        var s2 = el("a", "btn", "Select a size"); s2.href = "#sizes"; barBtnSlot.appendChild(s2);
      } else {
        buyArea.appendChild(buyButton(p, chosen, true));
        barBtnSlot.appendChild(buyButton(p, chosen, false));
      }
      if (p.status === "coming-soon") {
        var n = el("a", "small-link", "Ask to hear when it’s released");
        n.href = waLink("Hi 3Fluxe, please let me know when " + p.name + " is released."); n.target = "_blank"; n.rel = "noopener";
        buyArea.appendChild(n);
      }
    }

    if (p.sizes) {
      var fs = el("fieldset", "sizes"); fs.id = "sizes";
      fs.appendChild(el("legend", null, "Size · UK / Ireland"));
      var row = el("div", "size-row");
      p.sizes.forEach(function (s) {
        var lab = el("label", "size");
        var r = el("input"); r.type = "radio"; r.name = "size"; r.value = s.uk; r.id = "size-" + s.uk;
        r.addEventListener("change", function () {
          chosen = s.uk; priceEl.textContent = money(s.price); barPrice.textContent = money(s.price) + " · UK " + s.uk; refreshBuy();
        });
        lab.appendChild(r); lab.appendChild(el("span", null, s.uk)); row.appendChild(lab);
      });
      fs.appendChild(row); info.appendChild(fs);
      var guide = el("details", "size-guide");
      guide.appendChild(el("summary", null, "Size guide"));
      var tw = el("div", "scroll"); var tb = el("table");
      var thead = el("thead"); var hr = el("tr");
      ["UK / Ireland", "EU", "US", "Single price", "Bulk price per shirt"].forEach(function (t) { hr.appendChild(el("th", null, t)); });
      thead.appendChild(hr); tb.appendChild(thead);
      var tbody = el("tbody");
      p.sizes.forEach(function (s) {
        var tr = el("tr");
        [s.uk, s.eu, s.us, money(s.price), money(s.bulk)].forEach(function (v) { tr.appendChild(el("td", null, v)); });
        tbody.appendChild(tr);
      });
      tb.appendChild(tbody); tw.appendChild(tb); guide.appendChild(tw);
      guide.appendChild(el("p", "note", "EU and US sizes are approximate equivalents."));
      info.appendChild(guide);
    }
    info.appendChild(buyArea);

    if (p.details && p.details.length) {
      var dl = el("dl", "specs");
      p.details.forEach(function (d) {
        dl.appendChild(el("dt", null, d[0]));
        dl.appendChild(el("dd", d[1] ? null : "pending", d[1] || "To be confirmed"));
      });
      info.appendChild(dl);
    }
    info.appendChild(el("p", "note", "Shipping is charged separately. 3Fluxe confirms delivery and payment with you on WhatsApp."));

    wrap.appendChild(gal); wrap.appendChild(info); root.appendChild(wrap);
    if (p.bulk) root.appendChild(bulkSection(p));

    /* mobile buy bar */
    var bar = el("div", "buybar");
    var bt = el("div", "buybar-text");
    bt.appendChild(el("strong", null, p.name));
    var barPrice = el("span", null, fromPrice(p)); bt.appendChild(barPrice);
    bar.appendChild(bt); bar.appendChild(barBtnSlot);
    document.body.appendChild(bar); document.body.classList.add("has-buybar");
    refreshBuy();
    window.scrollTo(0, 0);
  }

  function bulkSection(p) {
    var sec = el("section", "bulk-box"); sec.id = "bulk-orders";
    sec.appendChild(el("p", "eyebrow", "Bulk Orders"));
    sec.appendChild(el("h2", null, "Bulk Orders"));
    sec.appendChild(el("p", "lede", p.bulk.text));
    var open = el("button", "btn gold", "Request a Bulk Quote"); open.type = "button";
    sec.appendChild(open);

    var form = el("form", "bulk-form"); form.hidden = true; form.noValidate = true;
    form.innerHTML =
      '<div class="field-row">' +
      '<label for="bq-name">Name<input id="bq-name" name="name" autocomplete="name" required></label>' +
      '<label for="bq-email">Email<input id="bq-email" name="email" type="email" autocomplete="email" required></label>' +
      '</div>' +
      '<fieldset><legend>Quantity per size (UK / Ireland)</legend><div class="qty-grid"></div></fieldset>' +
      '<p class="bulk-sum" aria-live="polite"></p>' +
      '<div class="field-row">' +
      '<label for="bq-dest">Delivery destination<input id="bq-dest" name="destination" placeholder="Town or city, country" required></label>' +
      '<label for="bq-date">Preferred delivery date<input id="bq-date" name="date" type="date"></label>' +
      '</div>' +
      '<p class="form-error" role="alert"></p>' +
      '<button class="btn" type="submit">Prepare my quote request</button>' +
      '<div class="send" hidden></div>';
    var grid = form.querySelector(".qty-grid");
    p.sizes.forEach(function (s) {
      var l = el("label", "qty"); l.setAttribute("for", "bq-" + s.uk);
      l.appendChild(el("span", null, "UK " + s.uk + " · " + money(s.bulk)));
      var i = el("input"); i.type = "number"; i.min = "0"; i.step = "1"; i.inputMode = "numeric"; i.id = "bq-" + s.uk; i.value = "0"; i.name = "qty-" + s.uk;
      l.appendChild(i); grid.appendChild(l);
    });
    var sum = form.querySelector(".bulk-sum");
    function totals() {
      var n = 0, t = 0, lines = [];
      p.sizes.forEach(function (s) {
        var q = Math.max(0, parseInt(form.querySelector("#bq-" + s.uk).value, 10) || 0);
        if (q) { n += q; t += q * s.bulk; lines.push("UK " + s.uk + ": " + q); }
      });
      return { n: n, t: t, lines: lines };
    }
    function update() {
      var x = totals();
      sum.textContent = x.n + " pieces selected · estimated " + money(x.t) + " at bulk prices, before shipping" +
        (x.n && x.n < p.bulk.minimum ? " · minimum order is " + p.bulk.minimum : "");
    }
    form.addEventListener("input", update); update();
    open.addEventListener("click", function () { form.hidden = false; open.hidden = true; form.querySelector("input").focus(); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = form.querySelector(".form-error"), send = form.querySelector(".send");
      var name = form.querySelector("#bq-name").value.trim(), email = form.querySelector("#bq-email").value.trim();
      var dest = form.querySelector("#bq-dest").value.trim(), date = form.querySelector("#bq-date").value;
      var x = totals();
      var problem = !name ? "Please add your name." :
        !/^\S+@\S+\.\S+$/.test(email) ? "Please add a valid email address." :
        x.n < p.bulk.minimum ? "Bulk orders start at " + p.bulk.minimum + " pieces. You have " + x.n + " so far." :
        !dest ? "Please add a delivery destination." : "";
      err.textContent = problem; send.hidden = true;
      if (problem) return;
      var msg = "Hi 3Fluxe, I'd like a bulk quote for the " + p.name + ".\n" +
        "Name: " + name + "\nEmail: " + email + "\n" +
        "Quantities: " + x.lines.join(", ") + " (" + x.n + " pieces)\n" +
        "Estimated at bulk prices: " + money(x.t) + " before shipping\n" +
        "Delivery destination: " + dest + "\nPreferred delivery date: " + (date || "Flexible");
      send.innerHTML = "";
      var w = el("a", "btn gold"); w.href = waLink(msg); w.target = "_blank"; w.rel = "noopener";
      w.innerHTML = waIcon; w.appendChild(document.createTextNode("Send on WhatsApp"));
      var m = el("a", "btn ghost", "Send by email");
      m.href = "mailto:3fluxe@gmail.com?subject=" + encodeURIComponent("Bulk quote: " + p.name) + "&body=" + encodeURIComponent(msg);
      var row = el("div", "btns"); row.appendChild(w); row.appendChild(m);
      send.appendChild(el("p", null, "Your request is ready. Choose how to send it:"));
      send.appendChild(row);
      send.appendChild(el("p", "note", "Email not opening? Write to 3fluxe@gmail.com."));
      send.hidden = false;
    });
    sec.appendChild(form);
    return sec;
  }
  if (root) { renderProduct(); window.addEventListener("hashchange", renderProduct); }

  /* ---------- bag page ---------- */
  var bagRoot = document.getElementById("bag-root");
  function renderBag() {
    if (!bagRoot) return;
    bagRoot.innerHTML = "";
    var items = memoryBag.filter(function (i) { return find(i.id); });
    if (!items.length) {
      bagRoot.appendChild(el("p", "lede", "Your bag is empty."));
      var s = el("a", "btn", "Shop ready to order"); s.href = "index.html#ready"; bagRoot.appendChild(s);
      return;
    }
    var list = el("ul", "bag-list"), total = 0, lines = [];
    items.forEach(function (it, idx) {
      var p = find(it.id), u = unitPrice(it), lt = u * it.qty; total += lt;
      lines.push("- " + p.name + (it.size ? ", UK " + it.size : "") + " × " + it.qty + " = " + money(lt));
      var li = el("li", "bag-item");
      var fig = el("figure", "photo contain"); showPhoto(fig, p.photos || []); li.appendChild(fig);
      var mid = el("div");
      var h = el("a", "bag-name", p.name); h.href = link(p); mid.appendChild(h);
      mid.appendChild(el("p", "note", (it.size ? "UK " + it.size + " · " : "") + money(u) + " each"));
      var q = el("div", "stepper");
      var minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "One fewer");
      var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "One more");
      var num = el("span", null, String(it.qty));
      minus.addEventListener("click", function () { change(it, -1); });
      plus.addEventListener("click", function () { change(it, 1); });
      q.appendChild(minus); q.appendChild(num); q.appendChild(plus); mid.appendChild(q);
      var rm = el("button", "small-link", "Remove"); rm.type = "button";
      rm.addEventListener("click", function () { change(it, -it.qty); });
      mid.appendChild(rm);
      li.appendChild(mid);
      li.appendChild(el("p", "bag-line", money(lt)));
      list.appendChild(li);
    });
    bagRoot.appendChild(list);
    var foot = el("div", "bag-foot");
    foot.appendChild(el("p", "bag-total", "Subtotal " + money(total)));
    foot.appendChild(el("p", "note", "Shipping is charged separately. You’ll confirm delivery and payment with 3Fluxe on WhatsApp."));
    var send = el("a", "btn block");
    send.href = waLink("Hi 3Fluxe, I'd like to order:\n" + lines.join("\n") + "\nSubtotal: " + money(total) + " (shipping separate)\nName:\nDelivery address:");
    send.target = "_blank"; send.rel = "noopener";
    send.innerHTML = waIcon; send.appendChild(document.createTextNode("Send my order on WhatsApp"));
    foot.appendChild(send);
    bagRoot.appendChild(foot);
  }
  function change(item, d) {
    var b = memoryBag.map(function (i) { return { id: i.id, size: i.size, qty: i.qty }; });
    var t = b.filter(function (i) { return i.id === item.id && i.size === item.size; })[0];
    if (t) t.qty += d;
    saveBag(b.filter(function (i) { return i.qty > 0; }));
    renderBag();
  }
  renderBag();

  /* ---------- WhatsApp links written in the HTML ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa")); a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- static photos in the HTML ---------- */
  document.querySelectorAll("figure.photo > img[src]").forEach(function (img) {
    var f = img.parentNode;
    function miss() { f.classList.add("missing"); }
    img.addEventListener("error", miss);
    if (img.complete && img.naturalWidth === 0) miss();
  });

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    nav.setAttribute("data-open", "false");
    btn.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") !== "true";
      nav.setAttribute("data-open", String(open)); btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Close" : "Menu";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.setAttribute("data-open", "false"); btn.setAttribute("aria-expanded", "false"); btn.textContent = "Menu"; }
    });
  }
  showCount();
  var year = document.getElementById("year"); if (year) year.textContent = new Date().getFullYear();
})();
