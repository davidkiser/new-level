(() => {
  const D = window.NEW_LEVEL, $ = (s, r = document) => r.querySelector(s);
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in n ? n[k] = v : n.setAttribute(k, v);
    n.append(...kids.filter(k => k !== null && k !== "")); return n;
  };

  /* Sample notes disappear once demo is set to false in data.js */
  if (!D.demo) document.querySelectorAll(".demo-only").forEach(n => n.remove());

  /* Level meter: fills as you scroll */
  const meter = $(".meter i");
  if (meter) {
    const set = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY / max) : 0;
      meter.style.clipPath = `inset(0 ${(1 - Math.max(.06, p)) * 100}% 0 0)`;
    };
    addEventListener("scroll", set, { passive: true }); addEventListener("resize", set); addEventListener("load", set); set();
  }

  /* Homepage: the bar turns solid once the big logo has scrolled away */
  const mast = $(".mast");
  if (mast) {
    const stick = () => document.body.classList.toggle("stuck", scrollY >= mast.offsetHeight - 1);
    addEventListener("scroll", stick, { passive: true }); addEventListener("resize", stick); addEventListener("load", stick); stick();
  }

  /* Dates */
  const day = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fmt = (d, o) => d.toLocaleDateString("en-US", o);
  const clock = t => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`; };
  const join = (...parts) => parts.filter(Boolean).join(", ");
  const cap = t => t && t[0].toUpperCase() + t.slice(1) + ".";
  const today = iso(new Date());
  const shows = D.shows.filter(s => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));

  const next = $("#next-show");
  if (next) next.textContent = shows.length
    ? `Next show: ${fmt(day(shows[0].date), { weekday: "long", month: "long", day: "numeric" })} at ${join(shows[0].venue, shows[0].city)}`
    : "New dates coming soon.";

  /* Calendar */
  const cal = $("#calendar");
  if (cal) {
    let picked = shows[0] || null;
    let month = picked ? day(picked.date) : new Date(); month.setDate(1);
    const grid = $("#cal-days"), title = $("#cal-title"), panel = $("#cal-show"), list = $("#show-list");

    const ics = s => {
      const esc = t => t.replace(/([\\;,])/g, "\\$1"), at = t => s.date.replace(/-/g, "") + "T" + t.replace(":", "") + "00";
      const [h, m] = (s.start || "0:0").split(":").map(Number), end = h + 2 > 23 ? "23:59" : String(h + 2).padStart(2, "0") + ":" + String(m).padStart(2, "0");
      const times = s.start ? [`DTSTART:${at(s.start)}`, `DTEND:${at(end)}`] : [`DTSTART;VALUE=DATE:${s.date.replace(/-/g, "")}`];
      const text = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//New Level//Shows//EN", "BEGIN:VEVENT",
        `UID:${s.date}@new-level-shows`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
        ...times, `SUMMARY:${esc("New Level at " + s.venue)}`,
        `LOCATION:${esc(join(s.venue, s.address || s.city))}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n") + "\r\n";
      const a = el("a", { href: URL.createObjectURL(new Blob([text], { type: "text/calendar" })), download: `new-level-${s.date}.ics` });
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };

    const draw = () => {
      title.textContent = fmt(month, { month: "long", year: "numeric" });
      const y = month.getFullYear(), m = month.getMonth(), first = new Date(y, m, 1).getDay(), count = new Date(y, m + 1, 0).getDate();
      const cells = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
      while (cells.length % 7) cells.push(null);
      const rows = [];
      for (let i = 0; i < cells.length; i += 7) rows.push(el("tr", {}, ...cells.slice(i, i + 7).map(n => {
        if (!n) return el("td");
        const key = iso(new Date(y, m, n)), s = shows.find(x => x.date === key), td = el("td");
        if (key === today) td.className = "today";
        if (s) {
          const b = el("button", { type: "button", "aria-pressed": String(s === picked) },
            el("b", {}, String(n)), " ", el("span", {}, s.city.split(",")[0]), el("span", { className: "sr" }, `, ${s.venue}`));
          b.onclick = () => { pick(s); $("#cal-days button[aria-pressed=true]").focus(); };
          td.append(b);
        } else td.append(String(n));
        return td;
      })));
      grid.replaceChildren(...rows);

      panel.replaceChildren();
      if (picked) {
        const add = el("button", { type: "button", className: "btn" }, "Add to my calendar"); add.onclick = () => ics(picked);
        panel.append(
          el("h3", {}, picked.venue),
          el("p", { className: "when" }, `${fmt(day(picked.date), { weekday: "long", month: "long", day: "numeric" })}${picked.city ? ", " + picked.city : ""}`),
          el("p", {}, [cap(join(picked.doors && `doors ${clock(picked.doors)}`, picked.start && `music ${clock(picked.start)}`)),
            cap(join(picked.price === "Free" ? "free entry" : picked.price, (picked.ages || "").toLowerCase())), picked.note].filter(Boolean).join(" ")),
          el("div", { className: "row" }, add, picked.tickets ? el("a", { className: "btn", href: picked.tickets }, "Get tickets") : ""));
      } else panel.append(el("h3", {}, "No shows booked"), el("p", {}, "New dates are on the way. Want one of them to be yours?"),
        el("div", { className: "row" }, el("a", { className: "btn", href: "contact.html" }, "Book the band")));

      list.replaceChildren(...shows.map(s => {
        const d = day(s.date), b = el("button", { type: "button", "aria-pressed": String(s === picked) },
          el("span", { className: "date" }, el("b", {}, String(d.getDate())), el("span", {}, fmt(d, { month: "short" }))),
          el("span", { className: "where" }, el("strong", {}, s.venue), el("span", {}, join(fmt(d, { weekday: "long" }), s.city))),
          el("span", { className: "price" }, s.price || ""));
        b.onclick = () => { pick(s); $("#show-list button[aria-pressed=true]").focus({ preventScroll: true }); panel.scrollIntoView({ block: "nearest" }); };
        return el("li", {}, b);
      }));
    };
    const pick = s => { picked = s; month = day(s.date); month.setDate(1); draw(); };
    $("#cal-prev").onclick = () => { month.setMonth(month.getMonth() - 1); draw(); };
    $("#cal-next").onclick = () => { month.setMonth(month.getMonth() + 1); draw(); };
    if (!shows.length) {
      $("#shows-intro").remove(); list.parentElement.replaceChildren(panel); $(".cal-wrap").classList.add("no-shows");
    }
    draw();
  }

  /* Gallery */
  const gal = $("#gallery");
  if (gal) {
    const box = $("#lightbox"), big = $("img", box), cap = $("p", box); let at = 0;
    const show = i => {
      at = (i + D.photos.length) % D.photos.length; const p = D.photos[at];
      big.src = `img/${p.file}.jpg`; big.alt = p.alt; cap.textContent = `Photo ${at + 1} of ${D.photos.length}`;
    };
    gal.append(...D.photos.map((p, i) => {
      const b = el("button", { type: "button", "aria-label": `Enlarge: ${p.alt}` },
        el("img", { loading: "lazy", src: `img/${p.file}-sm.jpg`, alt: "", width: p.w, height: p.h }));
      b.onclick = () => { show(i); box.showModal(); };
      return b;
    }));
    $("#lb-prev").onclick = () => show(at - 1);
    $("#lb-next").onclick = () => show(at + 1);
    $("#lb-close").onclick = () => box.close();
    box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
  }

  /* Merch */
  const shop = $("#merch");
  if (shop) shop.append(...D.merch.map(m => {
    const size = m.sizes.length > 1 ? el("select", { id: `size-${m.file}` }, ...m.sizes.map(s => el("option", {}, s))) : null;
    const go = el("a", { className: "btn", href: "contact.html" }, m.buy ? "Buy" : "Order", el("span", { className: "sr" }, ` ${m.name}`));
    const aim = () => go.href = m.buy || `contact.html?${new URLSearchParams({ item: m.file, size: size ? size.value : m.sizes[0] })}`;
    if (size) { size.value = m.sizes.includes("L") ? "L" : m.sizes[0]; size.onchange = aim; }
    aim(); addEventListener("pageshow", aim);
    return el("li", {},
      el("img", { src: `img/merch-${m.file}.jpg`, alt: m.alt, width: 800, height: 1000 }),
      el("div", { className: "tag" }, el("h2", {}, m.name), el("strong", {}, m.price)),
      el("div", { className: "pick" }, size && !m.buy ? el("label", {}, el("span", { className: "sr" }, `${m.name} `), "Size", size) : el("p", {}, m.sizes.join(", ")), go));
  }));

  /* Contact */
  const form = $("#contact-form");
  if (form) {
    const link = $("#email-link"); link.textContent = D.email; link.href = `mailto:${D.email}`;
    for (const f of [$("#name"), $("#message")]) f.addEventListener("input", () =>
      f.setCustomValidity(f.value && !f.value.trim() ? "Type something other than spaces." : ""));
    // Arriving from an Order button: fill in the item, but only if it's a real product and size
    const ask = new URLSearchParams(location.search), item = D.merch.find(m => m.file === ask.get("item"));
    if (item && item.sizes.includes(ask.get("size"))) {
      $("#topic").value = "Merch order";
      $("#message").value = `I'd like to order:\n${item.name}, ${ask.get("size")}, ${item.price}\nQuantity: 1`;
    }
    form.addEventListener("submit", e => {
      e.preventDefault();
      const f = new Map([...new FormData(form)].map(([k, v]) => [k, v.trim()])), out = $("#form-status");
      if (D.demo && f.get("topic") === "Merch order") out.textContent = "Merch isn't on sale yet, so this order wasn't sent.";
      else {
        out.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${D.email}.`;
        location.href = `mailto:${D.email}?subject=${encodeURIComponent(`${f.get("topic")}: ${f.get("name")}`)}&body=${encodeURIComponent(`${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`)}`;
      }
    });
  }
})();
