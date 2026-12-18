// PanelAtölye — örnek iş günü her zaman bugündür. Değişiklikler yalnızca bu sayfada yaşar.
(() => {
  const dlg = document.getElementById("demoDialog");
  if (!dlg || typeof dlg.showModal !== "function") {
    document.querySelectorAll(".card-demo").forEach((b) => (b.hidden = true));
    return;
  }
  const body = dlg.querySelector("#demoBody");
  const tabs = dlg.querySelector("#demoTabs");
  const views = dlg.querySelector("#demoViews");
  const quick = dlg.querySelector("#demoQuick");
  const toastEl = dlg.querySelector("#demoToast");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
  const number = (n) => Math.round(n).toLocaleString("tr-TR");
  const money = (n) => number(n) + " ₺";
  const ratio = (n, total) => total ? Math.round(n * 100 / total) : 0;
  const percent = (n, total) => {
    const value = ratio(n, total);
    return (value < 0 ? "−%" : "%") + Math.abs(value);
  };
  const mean = (total, count) => count ? money(total / count) : "—";
  const sum = (rows, value = (x) => x.amount) => rows.reduce((t, x) => t + value(x), 0);
  // Kayıtlardaki gün sayıları 18 = bugün olacak şekilde yazıldı (17 dün, 0 on sekiz gün önce).
  const today = 18;
  const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const weekdays = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  const start = new Date();
  const realDay = (day) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + day - today, 12);
  const date = (day) => {
    const d = realDay(day);
    return d.getDate() + " " + months[d.getMonth()].slice(0, 3);
  };
  const dateLabel = dlg.querySelector("#demoDate");
  if (dateLabel) {
    const month = months[start.getMonth()];
    dateLabel.innerHTML = ` · ${start.getDate()} ${month.slice(0, 3)}<span>${month.slice(3)} ${weekdays[start.getDay()]}</span>`;
  }
  const stamp = "14:30";
  let toastT;
  function toast(message = "") {
    clearTimeout(toastT);
    toastEl.textContent = message;
    toastEl.classList.toggle("show", !!message);
    if (message) toastT = setTimeout(() => toast(), 3100);
  }

  const paths = {
    cafe: "M3 9h14v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 10h1.5a3 3 0 0 1 0 6H16M3 22h15M7 6c2-2-1-2 0-4m5 4c2-2-1-2 0-4",
    salon: "M10 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm0 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM9 9l12 11M9 15 21 4",
    shop: "M4 8h16l1 13H3zM8 11V6a4 4 0 0 1 8 0v5",
    deals: "M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 12v3",
    overview: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    wallet: "M20 8V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7M21 13h-5v3h5",
    box: "M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7 5l9 5",
    calendar: "M3 5h18v16H3zM3 10h18M8 3v4m8-4v4m-9 8h2m4 0h4",
    clients: "M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 21v-2q0-5 8-5t8 5v2M18 4q5 3 0 6m2 5q3 1 2 6",
    receipt: "M5 21V3l3.5 2L12 3l3.5 2L19 3v18l-3.5-2L12 21l-3.5-2zM9 10h6m-6 4h4",
    back: "M8 4 3 9l5 5M4 9h11a5.5 5.5 0 0 1 0 11H7",
    up: "M3 18l7-7 4 4 7-9m-6 0h6v6",
    down: "M3 6l7 7 4-4 7 9m-6 0h6v-6",
    check: "M3 12l6 6L21 6",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
    plus: "M5 12h14M12 5v14",
    next: "M9 5l7 7-7 7",
    edit: "m4 15 12-12 5 5L9 20l-6 1zM13 6l5 5",
    bin: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",
    chat: "M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5ZM8 10h8m-8 4h5",
    warn: "M12 3 1.5 21h21zM12 10v4m0 3v.2",
    target: "M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l8-8m-3-2v5h5",
    pie: "M10 3a9 9 0 1 0 11 11H10zM14 2a9 9 0 0 1 8 8h-8z",
    cup: "M5 8h14l-2 13H7zM3 8h18M6 5l1-2h10l1 2M7 13h10",
    slice: "M3 11 17 4q4 1 4 7v8H3zM3 11h18M3 15h18M12 6V3",
    drop: "M12 2Q5 11 5 14a7 7 0 1 0 14 0q0-3-7-12Zm-3 12q0 3 3 3",
  };
  const icon = (key) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
  const button = (act, id, content, cls = "", label = "", disabled = false) =>
    `<button type="button" class="${cls}" data-act="${act}" data-i="${id}"${label ? ` aria-label="${esc(label)}"` : ""}${disabled ? " disabled" : ""}>${content}</button>`;
  const link = (page, label) => button("view", page, label + icon("next"), "link");
  const badge = (label, color = "") => `<span class="badge ${color}">${label}</span>`;
  const bar = (p, color = "") => `<span aria-hidden="true" class="track ${color}"><i style="width:${Math.min(100, Math.max(0, p))}%"></i></span>`;
  const avatar = (name) => `<span aria-hidden="true" class="avatar">${esc(Array.from(name)[0])}</span>`;
  const detail = (name, note) => `<div class="detail"><strong>${name}</strong><small>${note}</small></div>`;
  const list = (rows, empty = "Bu seçimde kayıt yok.") => rows.length
    ? `<ul class="records">${rows.join("")}</ul>` : `<p class="empty">${empty}</p>`;
  const line = (label, value, cls = "") => `<div class="line ${cls}"><span>${label}</span><strong>${value}</strong></div>`;
  const box = (title, content, side = "", cls = "") =>
    `<section class="box ${cls}"><div class="heading"><h3>${title}</h3>${side}</div>${content}</section>`;
  const notice = (page, label, text, symbol = "warn") =>
    `<button type="button" class="notice" data-act="view" data-i="${page}">${icon(symbol)}<span><strong>${label}</strong> ${text}</span>${icon("next")}</button>`;

  function stats(items) {
    return `<div class="metrics">${items.map(([label, value, note, symbol, progress], i) =>
      `<div class="d-stat${i < 4 ? " main" : ""}">
        <span>${label}${symbol ? icon(symbol) : ""}</span>
        <b>${value}</b><small>${note}</small>
        ${progress !== undefined ? bar(progress) : ""}
      </div>`).join("")}</div>`;
  }

  // Her filtre yalnızca yanındaki listeyi daraltır. Özet daima tüm kayıtları kapsar.
  let page = 0, filter = 0;
  const options = (labels, selected) => labels.map((label, i) =>
    `<option value="${i}"${i === selected ? " selected" : ""}>${esc(label)}</option>`).join("");
  const picker = (labels, label) =>
    `<select aria-label="${label}" data-field="filter">${options(labels, filter)}</select>`;
  // Telefonda kısa rapor, uzun işlem listesinden önce okunur.
  const split = (left, right, cls = "") =>
    `<div class="split ${cls}">${cls === "work" ? right + left : left + right}</div>`;

  // Kafe. Tutarlar hesap bazında, stok miktarları satış öncesindeki son sayımdan.
  const ledger = [
    ["14:20", "Süt ve krema", "İpek S.", 2400, "Nakit", "Gider"],
    ["14:05", "Masa 4 · Öğle menüsü", "Berk C.", 860, "Kart"],
    ["13:50", "Masa 2 · Tost ve çay", "Ceren Y.", 420, "Veresiye"],
    ["13:35", "Masa 6 · Kahve ve tatlı", "Gül A.", 745, "Nakit"],
    ["13:10", "Paket · 12 kutu kahve", "Kerem D.", 2880, "Kart"],
    ["12:55", "Bahçe 3 · Öğle menüsü", "Deniz Ö.", 1260, "Kart"],
    ["12:32", "Masa 7 · Sandviç", "Arzu T.", 540, "Nakit"],
    ["12:10", "Masa 9 · Filtre kahve", "Cem B.", 255, "Veresiye"],
    ["11:45", "Paket · 6 dilim tatlı", "Nehir E.", 570, "Kart"],
    ["11:20", "Masa 1 · Kahvaltı", "Sinem G.", 1480, "Nakit"],
    ["11:05", "Masa 5 · Kahvaltı", "İrem U.", 1160, "Kart"],
    ["10:42", "Bahçe 2 · Kahvaltı", "Gökçe Ş.", 1850, "Kart"],
    ["10:15", "Masa 8 · Çay ve simit", "Ekin V.", 350, "Nakit"],
    ["09:38", "Paket · Latte", "Adnan N.", 480, "Kart"],
    ["09:10", "Masa 3 · Kahvaltı", "Gizem F.", 1350, "Nakit"],
    ["08:45", "Paket · Kahve ve su", "Can K.", 650, "Kart"],
  ].map(([time, item, name, amount, method, kind = "Satış"], id) =>
    ({ id, time, item, name, amount, method, kind }));
  const stock = [
    ["Kahve çekirdeği", 16, 80, 12, "porsiyon"], ["Süt", 28, 80, 15, "porsiyon"],
    ["Cheesecake", 4, 24, 4, "dilim"], ["Karton bardak", 130, 300, 40, "adet"],
    ["Su", 34, 60, 10, "şişe"], ["Siyah çay", 42, 60, 10, "porsiyon"],
    ["Tost ekmeği", 22, 80, 20, "dilim"], ["Limonata", 9, 30, 6, "şişe"],
  ].map(([item, qty, max, low, unit]) => ({ item, qty, max, low, unit }));
  const suppliers = [
    ["Murat T.", "Kahve", 3150, 18], ["Mine A.", "Unlu mamuller", 1240, 20],
    ["Emir E.", "Kasa iadesi", -380, 21], ["İpek S.", "Süt", 860, 23],
    ["İlker Y.", "Ambalaj", 1750, 25], ["Aylin Ş.", "Tüp depozitosu", -540, 26],
    ["Onur D.", "Çay", 940, 27], ["Birce U.", "Meyve", 630, 28],
  ].map(([name, item, amount, due]) => ({ name, item, amount, due }));
  const products = [
    ["Filtre kahve", 85, [0, 3], "cafe"], ["Latte", 120, [0, 1, 3], "cup"],
    ["Cheesecake", 95, [2], "slice"], ["Su", 30, [4], "drop"],
  ];
  const history = [10120, 13160, 9640, 11950, 10830, 12585];
  const lowStock = (x) => x.qty <= x.low;
  let card = false;
  function salesChart(total) {
    const amounts = [...history, total];
    const max = Math.max(...amounts);
    const min = Math.min(...amounts) * .92;
    const y = amounts.map((v) => 100 - 86 * (v - min) / (max - min));
    const path = y.reduce((d, h, i) => i === 0 ? `M0 ${h}` :
      `${d} C${i * 100 - 50} ${y[i - 1]} ${i * 100 - 50} ${h} ${i * 100} ${h}`, "");
    return box("Son 7 günün cirosu", `<div class="sales-plot">
      <svg aria-hidden="true" viewBox="0 0 600 110" preserveAspectRatio="none">
        <defs><linearGradient id="demoShade" x2="0" y2="1"><stop stop-color="#ef7e43" stop-opacity=".38"/><stop offset="1" stop-color="#ef7e43" stop-opacity=".03"/></linearGradient></defs>
        <path class="guides" d="M0 16H600M0 47H600M0 78H600M0 109H600"/>
        <path class="area" d="${path} V110H0Z"/><path class="curve" d="${path}"/>
      </svg>
      ${[12, 13, 14, 15, 16, 17].map((d) => ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"][realDay(d).getDay()]).concat("Bugün").map((day, i) =>
        `<div style="--y:${y[i] / 1.1}%"><span>${day}</span><b>${number(amounts[i])}</b></div>`).join("")}
      </div>`, badge("Türk lirası"), "plot-box");
  }
  function till() {
    return box("Hızlı satış", `<div class="products">${products.map(([name, amount, , symbol], i) =>
      button("sell", i, `${icon(symbol)}${detail(name, money(amount))}${icon("plus")}`, "product", name + " satışı ekle, " + money(amount))
    ).join("")}</div>`, `<select aria-label="Satış ödeme türü" data-field="method">${options(["Nakit", "Kart"], +card)}</select>`);
  }
  function cafeRender() {
    const sales = ledger.filter((x) => x.kind === "Satış");
    const expenses = ledger.filter((x) => x.kind === "Gider");
    const receipts = ledger.filter((x) => x.kind === "Tahsilat");
    const credit = sales.filter((x) => x.method === "Veresiye");
    const byMethod = (method) => sum(sales.filter((x) => x.method === method));
    const total = sum(sales), cost = sum(expenses), net = total - cost;
    const cash = byMethod("Nakit"), cards = byMethod("Kart");
    const owed = suppliers.filter((x) => !x.paid && x.amount > 0);
    const due = suppliers.filter((x) => !x.paid && x.amount < 0);
    const low = stock.filter(lowStock);
    const alert = low.length
      ? notice(2, "Kritik stok", low.map((x) => x.item + " · " + x.qty + " " + x.unit).join(", "))
      : notice(2, "Stok yeterli", "Ürünleri ve tedarikçileri inceleyin.", "check");
    if (page === 0) {
      const growth = ratio(total - history.at(-1), history.at(-1));
      return stats([
        ["Bugünkü ciro", money(total), `Düne göre ${growth >= 0 ? "+" : "−"}%${Math.abs(growth)}`, "up"],
        ["Gider", money(cost), expenses.length + " ödeme", "down"],
        ["Günün neti", money(net), "Ciro eksi gider", "wallet"],
        ["Satış adedi", sales.length, credit.length + " veresiye hesap", "receipt"],
        ["Ortalama hesap", mean(total, sales.length), "Satış başına"],
        ["Veresiye alacak", money(sum(credit)), "Cirodaki payı " + percent(sum(credit), total)],
        ["Tedarikçi borcu", money(sum(owed)), owed.length + " açık hesap"],
        ["Kritik stok", low.length, stock.length + " ürün izleniyor", null, ratio(low.length, stock.length)],
      ]) + split(salesChart(total), till(), "summary") + alert;
    }
    if (page === 1) {
      const report = box("Gün sonu kasa raporu",
        line("Nakit satış", money(cash)) + line("Kartla satış", money(cards)) +
        line("Veresiye", money(sum(credit))) + line("Toplam ciro", money(total), "total") +
        line("Nakit gider", "−" + money(cost)) + line("Günün neti", money(net), "total") +
        line("Tedarikçiden tahsilat", money(sum(receipts))) +
        line("Nakit değişimi", money(cash - cost + sum(receipts)), "total") +
        `<p class="hint">Nakit değişimi, nakit satış ve tedarikçi tahsilatından giderler düşülerek hesaplanır.</p>`);
      const rows = ledger.filter((x) => [true, x.kind === "Satış", x.kind === "Gider", x.method === "Veresiye", x.kind === "Tahsilat"][filter]);
      return split(box("Kasa hareketleri", list(rows.map((x) =>
        `<li tabindex="-1" data-row="collect-${x.id}">${detail(x.item, `${x.time} · ${x.name} · ${x.method}${x.kind !== "Satış" ? " · " + x.kind : ""}`)}
          <div class="end"><strong class="${x.kind === "Gider" ? "loss" : ""}">${x.kind === "Gider" ? "−" : ""}${money(x.amount)}</strong>
          ${x.method === "Veresiye" ? button("collect", x.id, "Tahsil et", "soft", x.name + " nakit tahsil et") : ""}</div></li>`)),
        picker(["Tümü", "Satış", "Gider", "Veresiye", "Tahsilat"], "Kasa işlemi")), report, "work");
    }
    return split(box("Stok durumu", `<p class="hint">Azalan ürünleri depodan tamamlayın. Bu aktarım kasayı etkilemez.</p>` +
      list(stock.map((x, i) => `<li class="stock-row" tabindex="-1" data-row="restock-${i}">
        ${detail(x.item, `${x.qty} ${x.unit} · Alt sınır ${x.low}`)}
        ${lowStock(x) ? button("restock", i, "Kritik · Stok ekle", "risk", x.item + " için stok ekle") : badge("Yeterli", "good")}
        ${bar(ratio(x.qty, x.max), lowStock(x) ? "red" : "green")}</li>`)), badge(low.length + " kritik", low.length ? "risk" : "good")),
      box("Tedarikçi borç ve alacakları", line("Borç", money(sum(owed))) + line("Alacak", money(-sum(due))) +
        list(suppliers.map((x, i) => `<li tabindex="-1" data-row="settle-${i}">${detail(x.name + " · " + x.item, `${x.amount > 0 ? "Borç" : "Alacak"} · Vade ${date(x.due)}`)}
        <div class="end"><strong>${money(Math.abs(x.amount))}</strong>${x.paid ? badge("Kapandı", "good") :
          button("settle", i, x.amount > 0 ? "Öde" : "Tahsil et", "soft", x.name + (x.amount > 0 ? " borcunu öde" : " alacağını tahsil et"))}</div></li>`))));
  }
  function cafeAct(act, id) {
    if (act === "sell") {
      const [item, amount, uses] = products[id];
      if (uses.some((i) => !stock[i].qty)) return toast("Stok bitti. Stok ekranından ürün ekleyin.");
      uses.forEach((i) => stock[i].qty--);
      ledger.unshift({ id: ledger.length, time: stamp, item, name: "Tezgâh", amount, kind: "Satış", method: card ? "Kart" : "Nakit" });
      toast(`${item} · ${money(amount)} satış eklendi.${uses.some((i) => lowStock(stock[i])) ? " Stok azaldı." : ""}`);
    } else if (act === "restock") {
      const x = stock[id];
      x.qty = x.max;
      toast(x.item + " stoku tamamlandı.");
    } else if (act === "collect") {
      const x = ledger.find((row) => row.id === id);
      x.method = "Nakit";
      toast(money(x.amount) + " nakit alındı.");
    } else if (act === "settle") {
      const x = suppliers[id];
      x.paid = true;
      ledger.unshift({ id: ledger.length, time: stamp, item: x.item, name: x.name, amount: Math.abs(x.amount), kind: x.amount > 0 ? "Gider" : "Tahsilat", method: "Nakit" });
      toast("Tedarikçi hesabı kapandı. Kasa güncellendi.");
    }
  }


  // Kuaför. Bir saatlik zaman dilimleri, her müşteri için bir randevu.
  const services = [["Saç kesimi", 750], ["Fön", 400], ["Bakım", 950], ["Saç boyama", 1850], ["Sakal", 350]];
  const states = ["Bekliyor", "Onaylı", "Tamamlandı", "Gelmedi"];
  const hours = Array.from({ length: 12 }, (_, i) => String(9 + i).padStart(2, "0") + ":00");
  const slots = [
    ["Elif K.", 3, 2, date(-8) + " · Dip boya, açık kestane.", "Renk kodu 5.3 • Kontrol " + date(39)],
    ["Mert A.", 0, 2, date(-10) + " · Makasla kısa kesim.", "Yanlar kısa, üstler uzun."],
    ["Selin Y.", 2, 2, "", "Nem bakımı • Kontrol " + date(33)],
    ["Emre S.", 4, 3, date(4) + " · Sakal düzeltme.", "Yeni saat için arayın."],
    ["Duygu P.", 1, 2, date(13) + " · Dalgalı fön.", "Uçlara hafif dalga."],
    ["Ayşe D.", 2, 1, date(-3) + " · Protein bakımı.", "Saç uçları kuru."],
    ["Can B.", 0, 0, date(-14) + " · Saç kesimi.", "Ense doğal kalsın."],
    null,
    ["Zeynep T.", 3, 0, date(-16) + " · Karamel balyaj.", "Önce renk seçilecek."],
    ["Burak K.", 4, 1, "", "İlk ziyaret."],
    null,
    ["Derya M.", 1, 0, date(5) + " · Düz fön.", "Akşam daveti için."],
  ].map((row) => row && ({ name: row[0], service: row[1], state: row[2], past: row[3], note: row[4] }));
  const guests = ["Sena İ.", "Orhan C.", "İnci Ö.", "Tuna B.", "Gizem E.", "Melis D.", "Arda M.", "Çağla U.", "Özge Ş.", "Seray P.", "Ahmet İ.", "Simge V."];
  let editing = -1;
  const booked = () => slots.flatMap((x, i) => x ? [{ ...x, i }] : []);
  const price = (x) => services[x.service][1];
  const serviceName = (x) => services[x.service][0];
  const available = () => slots.findIndex((x, i) => !x && hours[i] > stamp);
  function salonEditor() {
    const x = slots[editing];
    return box("Randevuyu düzenle", `<form id="demoEdit" class="fields" autocomplete="off">
      <label>Müşteri adı<input name="client" type="text" required maxlength="60" value="${esc(x.name)}"></label>
      <label>Saat<select name="hour">${hours.map((h, i) => slots[i] && i !== editing ? "" :
        `<option value="${i}" ${i === editing ? "selected" : ""}>${h}</option>`).join("")}</select></label>
      <label>İşlem<select name="service">${options(services.map(([s, amount]) => s + " · " + money(amount)), x.service)}</select></label>
      <label>Durum<select name="state">${options(states, x.state)}</select></label>
      <label class="wide">İşlem notu<textarea name="note" maxlength="240" rows="2">${esc(x.note)}</textarea></label>
      <div class="actions wide">${button("cancel", editing, "Vazgeç")}<button type="submit" class="primary">Uygula</button></div>
    </form>`);
  }
  function salonRender() {
    const all = booked(), open = hours.length - all.length;
    const active = all.filter((x) => x.state !== 3);
    const waiting = all.filter((x) => x.state === 0);
    const remind = waiting.filter((x) => !x.sent);
    const done = all.filter((x) => x.state === 2);
    const expected = sum(active, price), paid = sum(done, price);
    const reminder = button("remind", 0, icon("chat") + (remind.length
      ? `${remind.length} kişiye WhatsApp ile hatırlat` : waiting.length ? "Hatırlatıldı · Onay bekleniyor" : "Onay bekleyen yok"),
      "whatsapp", "", !remind.length);
    function status(x) {
      if (x.state >= 2) return badge(states[x.state], x.state === 2 ? "good" : "risk");
      const label = x.sent && !x.state ? "Hatırlatıldı" : states[x.state];
      return button("toggle", x.i, label, x.state ? "good" : "amber",
        `${x.name} · ${label} · ${x.state ? "Onayı kaldır" : "Onayla"}`);
    }
    const info = (x) => detail(esc(x.name), serviceName(x) + " · " + money(price(x)));
    const edit = (x) => button("edit", x.i, icon("edit"), "square", x.name + " randevusunu düzenle");
    const intro = editing >= 0 ? salonEditor() : "";
    if (page === 0) {
      const occupied = ratio(all.length, hours.length);
      const breakdown = services.map(([label], i) => {
        const rows = active.filter((x) => x.service === i);
        return [label, sum(rows, price), rows.length];
      });
      return stats([
        ["Bugünkü randevu", all.length, hours.length + " saatlik program", "calendar"],
        ["Doluluk", "%" + occupied, open + " boş saat", "pie", occupied],
        ["Beklenen ciro", money(expected), "Tahsilat dâhil", "up"],
        ["Tahsil edilen", money(paid), done.length + " işlem bitti", "wallet"],
        ["Onay bekleyen", waiting.length, remind.length + " hatırlatma kaldı"],
        ["Yeni müşteri", all.filter((x) => !x.past).length, "İlk randevusu"],
        ["Gelmeyen", all.length - active.length, "Ciroya dâhil değil"],
        ["Kalan tahsilat", money(expected - paid), "Açık randevular"],
      ]) + split(bars("İşleme göre beklenen ciro", breakdown, "randevu"),
        box("Onay bekleyenler", list(waiting.slice(0, 3).map((x) =>
          `<li><time>${hours[x.i]}</time>${info(x)}${status(x)}</li>`), "Onay bekleyen randevu yok.") + reminder,
          link(1, "Program")), "summary") +
        notice(2, "Müşteri notları", "İşlem geçmişini ve kontrol tarihlerini görün.", "clients");
    }
    if (page === 2) {
      return intro + box("Müşteri işlem geçmişi", list(all.filter((x) =>
        [true, !x.past, !!x.past][filter]).map((x) => `<li>${avatar(x.name)}${detail(esc(x.name) + " · " + hours[x.i],
          `${esc(x.past || "İlk randevu")}<br>Bugün · ${serviceName(x)} · ${states[x.state]}<br>${esc(x.note)}`)}${edit(x)}</li>`)),
        picker(["Tümü", "Yeni", "Daha önce gelen"], "Müşteri türü"));
    }
    return intro + split(box("Günün programı", list(slots.map((x, i) => {
      if (!x) return filter && filter !== 2 ? "" :
        `<li>${button("add", i, `<time>${hours[i]}</time> Boş · Randevu ekle ${icon("plus")}`, "free")}</li>`;
      if (filter === 2 || filter === 1 && x.state || filter === 3 && x.state !== 2) return "";
      const row = { ...x, i };
      return `<li class="appointment"><time>${hours[i]}</time>${info(row)}
        <div class="actions">${status(row)}${edit(row)}${button("del", i, icon("bin"), "square", x.name + " randevusunu sil")}</div></li>`;
    }).filter(Boolean)), picker(["Tümü", "Bekliyor", "Boş saatler", "Tamamlandı"], "Randevu durumu")),
    `<div class="stack">${box("WhatsApp hatırlatması", `<p class="hint">Onay bekleyenlere örnek hatırlatma yapın. Gerçek mesaj gönderilmez.</p>` + reminder)}
    ${box("Günlük tahsilat", line("Tamamlanan işlemler", money(paid)) + line("Beklenen toplam", money(expected), "total") +
      `<p class="hint">Duruma dokunarak onay verin. Kalem simgesinden saati ve işlemi değiştirin. Tamamlanan randevular tahsilata eklenir.</p>`)}</div>`, "work");
  }
  function salonAct(act, id) {
    const x = slots[id];
    if (act === "edit") {
      editing = id;
      return "#demoEdit input";
    }
    editing = -1;
    if (act === "add") {
      if (id < 0 || x) return toast("Tüm saatler dolu.");
      const name = guests.find((n) => !slots.some((r) => r && r.name === n));
      slots[id] = { name, service: id % services.length, state: 0, past: "", note: "" };
      filter = 0;
      toast(hours[id] + " · " + name + " eklendi. Kalemle düzenleyin.");
      return selector("edit", id);
    }
    if (act === "del") {
      slots[id] = null;
      toast("Randevu silindi.");
      return selector("add", id);
    }
    if (act === "toggle") {
      x.state = 1 - x.state;
      x.sent = false;
      toast(x.state ? "Randevu onaylandı." : "Randevu onay bekliyor.");
    }
    if (act === "remind") {
      const pending = slots.filter((r) => r && !r.state && !r.sent);
      pending.forEach((r) => (r.sent = true));
      toast(`${pending.length} hatırlatma yapıldı. Gerçek mesaj gönderilmedi.`);
    }
    if (act === "cancel") return selector("edit", id);
  }
  function updateSlot(form) {
    const data = new FormData(form);
    const name = data.get("client").trim(), hour = +data.get("hour");
    if (!name || slots.some((x, i) => i !== editing && x && x.name.toLocaleLowerCase("tr") === name.toLocaleLowerCase("tr"))) {
      form.elements.client.focus();
      toast(name ? "Bu adla zaten bir randevu var." : "Müşteri adını girin.");
      return;
    }
    const old = slots[editing];
    slots[editing] = null;
    slots[hour] = { name, service: +data.get("service"), state: +data.get("state"), note: data.get("note").trim(), past: old.past };
    editing = -1;
    filter = 0;
    paint(selector("edit", hour));
    toast("Randevu ve müşteri notu güncellendi.");
  }

  // Çubuk boyu en yüksek tutara göre, her satırın tutarı ve adedi metin olarak da görünür.
  function bars(title, rows, unit) {
    const max = Math.max(...rows.map(([, v]) => v));
    return box(title, `<div class="breakdown">${rows.map(([label, value, count]) =>
      `<div>${line(`${label} <small>· ${count}</small>`, money(value))}${bar(ratio(value, max))}</div>`).join("")}</div>`,
      badge(sum(rows, (x) => x[2]) + " " + unit));
  }


  // Seramik atölyesi. Ürün, fiyat, üretim maliyeti ve gram cinsinden çamur.
  const catalog = [
    ["Seramik kupa × 2", 480, 185, 600], ["Servis tabağı seti", 1250, 560, 1650],
    ["Büyük vazo", 690, 315, 900], ["Kahve fincanı × 4", 920, 390, 830],
    ["Çay seti", 1100, 490, 1400], ["Sırlı kâse × 2", 680, 275, 860],
    ["Zeytinlik", 380, 145, 320], ["Kahvaltı seti", 1680, 790, 2200],
  ];
  const delivery = ["Hazırlanıyor", "Kargoda", "Teslim edildi"];
  const methods = ["Havale/EFT", "Kapıda ödeme"];
  const issueNames = ["", "İade", "Değişim"];
  const shipping = 65;
  function order(id, name, item, day, time, stage, method, paid, issue = 0, reason = "") {
    const [product, amount, cost, clay] = catalog[item];
    return { id, name, product, amount, cost, clay, day, time, stage, method, paid, issue, reason };
  }
  const orders = [
    order(1042, "Aslı D.", 0, 18, "13:40", 0, 0, false),
    order(1041, "Seda K.", 1, 18, "11:15", 0, 1, false),
    order(1040, "Mert Ç.", 2, 18, "09:30", 0, 0, true),
    order(1039, "Naz A.", 3, 17, "17:55", 0, 0, false),
    order(1038, "Ece Y.", 4, 17, "15:45", 1, 0, true),
    order(1037, "Sıla İ.", 5, 17, "11:20", 1, 1, false),
    order(1036, "Utku Ö.", 7, 16, "10:10", 1, 0, true),
    order(1035, "Bora S.", 6, 15, "16:55", 2, 1, true),
    order(1034, "Umut K.", 2, 14, "15:42", 2, 0, true, 2, "Renk değişimi"),
    order(1033, "Filiz B.", 3, 14, "09:18", 2, 0, true),
    order(1032, "Nisa U.", 1, 13, "18:45", 2, 0, true, 1, "Ölçü uygun değil"),
    order(1031, "Duru A.", 4, 13, "09:34", 2, 1, true),
    order(1030, "Bülent Ş.", 5, 12, "12:48", 2, 0, true),
    order(1029, "Selma E.", 7, 12, "08:24", 2, 0, true),
    order(1028, "Bahar M.", 3, 12, "08:10", 2, 0, true),
    order(1027, "Gizem Ç.", 1, 12, "08:05", 2, 1, true),
    order(1026, "Suat G.", 0, 12, "07:40", 2, 0, true),
  ];
  const buyers = ["Yağmur A.", "Ömer Z.", "Emel S.", "Nazlı Ç.", "Nihat E.", "Simay G.", "Selçuk B.", "Damla V."];
  const awaiting = (o) => !o.method && !o.paid;
  const fulfilled = (o) => o.stage === 2 && o.issue !== 1;
  const orderName = (o) => `#${o.id} · ${o.name}`;
  function advance(o) {
    if (o.issue) return badge(issueNames[o.issue], o.issue === 1 ? "risk" : "amber");
    if (o.stage === 2) return badge("Teslim edildi", "good");
    return button("step", o.id, delivery[o.stage] + icon("next"), o.stage ? "blue" : "amber",
      orderName(o) + " · " + delivery[o.stage] + (o.stage ? " · Teslim et" : awaiting(o) ? " · Havaleyi al ve kargoya ver" : " · Kargoya ver"));
  }
  function deliveryChart(counts) {
    let offset = 0;
    return box("Sipariş durumu", `<div class="donut">
      <div class="wheel"><svg aria-hidden="true" viewBox="0 0 120 120">
      ${counts.map((n, i) => {
        const start = offset, arc = 100 * n / orders.length;
        offset += arc;
        return `<circle cx="60" cy="60" r="50" pathLength="100" style="stroke:var(--c${i})" stroke-dasharray="${arc} 100" stroke-dashoffset="-${start}"/>`;
      }).join("")}</svg><strong>${orders.length}</strong><small>sipariş</small></div>
      <div>${counts.map((n, i) => line(`<i style="background:var(--c${i})"></i>${[...delivery, "İade"][i]}`, n)).join("")}</div></div>`,
      badge(date(12) + " – " + date(18)));
  }
  function shopRender() {
    const complete = orders.filter(fulfilled), returns = orders.filter((o) => o.issue === 1);
    const exchanges = orders.filter((o) => o.issue === 2);
    const bank = orders.filter(awaiting), ready = orders.filter((o) => !o.stage);
    const transit = orders.filter((o) => o.stage === 1);
    const total = sum(complete), cost = sum(complete, (o) => o.cost);
    const freight = shipping * (complete.length + (returns.length + exchanges.length) * 2);
    const profit = total - cost - freight;
    const margin = total ? percent(profit, total) : "—";
    if (page === 0) {
      return stats([
        ["Sipariş", orders.length, ready.length + " hazırlanıyor", "shop"],
        ["Ciro", money(total), complete.length + " teslim · İade hariç", "up"],
        ["Net kâr", money(profit), "Masraflar sonrası", "wallet"],
        ["Kâr marjı", margin, "Net kâr / ciro", "pie", ratio(profit, total)],
        ["Kargoda", transit.length, money(sum(transit)) + " tutarında"],
        ["Bekleyen havale", money(sum(bank)), bank.length + " sipariş"],
        ["İade oranı", percent(returns.length, orders.length), returns.length + " iade · " + exchanges.length + " değişim"],
        ["Ortalama sepet", mean(sum(orders) - sum(returns), orders.length - returns.length), "İadeler hariç"],
      ]) + split(deliveryChart([ready.length, transit.length, complete.length, returns.length]),
        box("Sıradaki gönderiler", list([...ready, ...transit].slice(0, 3).map((o) =>
          `<li>${detail(orderName(o), o.product + " · " + money(o.amount))}${advance(o)}</li>`), "Tüm siparişler teslim edildi.") +
          `<p class="hint">Duruma dokunarak ilerleyin. Kargoya verirken havale alınmış sayılır.</p>`, link(1, "Tümü")), "summary") +
        notice(2, "İade ve değişim", `${money(sum(returns))} iade · ${exchanges.length} değişim`, "back");
    }
    if (page === 2) {
      const issueRows = (o) => `<li class="wrap">${detail(orderName(o) + " · " + money(o.amount),
        `${o.product} · ${o.issue ? esc(o.reason) + " · " + date(today) : "Teslim edildi"}`)}
        <div class="actions">${o.issue ? badge(issueNames[o.issue], o.issue === 1 ? "risk" : "amber") + button("undo", o.id, "Geri al", "", orderName(o) + " işlemini geri al")
          : button("return", o.id, "İade", "soft", orderName(o) + " iade") + button("exchange", o.id, "Değişim", "", orderName(o) + " değişim")}</div></li>`;
      return split(box("İade ve değişim kayıtları", line("İade tutarı", money(sum(returns))) +
        line("Değişim sayısı", exchanges.length) + list(orders.filter((o) => o.issue).map(issueRows)) +
        `<p class="hint">İadede ürün bedeli cirodan, üretim maliyeti giderden düşer. Değişim aynı tutardadır. İadede iki, değişimde üç kargo ücreti hesaplanır.</p>`),
        box("Teslim edilenler", list(complete.filter((o) => !o.issue).map(issueRows), "İşlem yapılacak teslimat yok.")));
    }
    const rows = orders.filter((o) => [true, !o.stage, o.stage === 1, fulfilled(o), awaiting(o), !!o.issue][filter]);
    const clayLeft = 35000 - sum(orders, (o) => o.clay);
    return split(box("Siparişler", `<p class="hint">Duruma dokunarak ilerleyin. Havale en geç kargoya verirken, kapıda ödeme teslimde alınır.</p>` +
      list(rows.map((o) => `<li class="wrap" tabindex="-1" data-row="step-${o.id}">
        ${detail(orderName(o) + " · " + money(o.amount), `${o.product} · ${date(o.day)} ${o.time}<br>${methods[o.method]} · ${o.issue === 1 ? "İade edildi" : o.paid ? "Ödendi" : "Bekliyor"}
        ${o.stage ? "<br>Takip · YK" + (2800 + o.id) : ""}`)}
        <div class="end">${advance(o)}${awaiting(o) ? button("transfer", o.id, "Havale geldi", "soft", orderName(o) + " havale geldi") : ""}</div></li>`)),
      picker(["Tümü", ...delivery, "Havale bekliyor", "İade / değişim"], "Sipariş durumu")),
    `<div class="stack">${box("Maliyet ve kâr", line("Ciro", money(total)) + line("Üretim maliyeti", money(cost)) +
      line("Kargo gideri", money(freight)) + line("Net kâr", money(profit), "total") + line("Kâr marjı", margin) +
      `<p class="hint">Teslim edilen siparişler esas alınır. Kargo başına ${money(shipping)} gider vardır. İade ve değişim kargoları dâhildir.</p>`)}
    ${box("Hammadde stoku", line("Seramik çamuru", number(clayLeft) + " g") + bar(ratio(clayLeft, 35000)) +
      `<p class="hint">Siparişte ayrılan malzeme stoktan düşer.</p>`)}</div>`, "work");
  }
  function shopAct(act, id) {
    if (act === "order") {
      const i = orders[0].id - 1042;
      if (i >= buyers.length) return toast("Örnek siparişlerin hepsi eklendi.");
      orders.unshift(order(orders[0].id + 1, buyers[i], i, today, stamp, 0, i % 2, false));
      filter = 0;
      toast(orderName(orders[0]) + " siparişi eklendi.");
      return;
    }
    const o = orders.find((x) => x.id === id);
    if (act === "step" && o.stage < 2) {
      o.stage++;
      if (o.stage === 2 || !o.method) o.paid = true;
      toast(`#${id} · ${delivery[o.stage]}${o.stage === 1 ? " · Takip YK" + (2800 + id) : ""}`);
    } else if (act === "transfer") {
      o.paid = true;
      toast(money(o.amount) + " havale alındı.");
      return selector("step", id);
    } else if (o.stage === 2) {
      o.issue = { return: 1, exchange: 2, undo: 0 }[act];
      o.reason = ["", "Müşteri iadesi", "Model değişimi"][o.issue];
      toast(`#${id} · ${o.issue ? issueNames[o.issue] + " işlendi." : "İşlem geri alındı."}`);
      return selector(o.issue ? "undo" : "return", id);
    }
  }


  // Ajans. Gelir hedefi onaylı tekliflere, tahsilat ise ödeme kayıtlarına bağlı.
  const jobs = ["İlan çekimi", "Web sitesi", "Sosyal medya", "Katalog"];
  function offer(id, name, job, amount, day, time, note, signed = 0, due = 0, paid = 0, call = 0) {
    return { id, name, job, amount, day, time, note, signed, due, paid, call };
  }
  const offers = [
    offer(1, "Defne A.", 0, 8500, 18, "13:15", "Üç daire için iç mekân çekimi istedi.", 0, 0, 0, 19),
    offer(2, "Ozan T.", 1, 23500, 17, "16:40", "Portföy sayfası için örnek bekliyor.", 0, 0, 0, 18),
    offer(3, "Zehra D.", 2, 12500, 16, "11:20", "Ayda sekiz paylaşım için anlaştık.", 17, 24),
    offer(4, "Yağız M.", 3, 14500, 15, "10:10", "Basılı katalog yerine PDF istiyor.", 0, 0, 0, 20),
    offer(5, "Ahmet Ç.", 0, 6900, 14, "09:45", "Dış cephe fotoğrafları teslim edildi.", 15, 17),
    offer(6, "Büşra E.", 1, 26000, 12, "15:30", "Yeni kiralık ilanlarını kendisi girecek.", 14, 21),
    offer(7, "Uğur B.", 3, 9500, 11, "14:10", "Sayfa sayısı netleşince aranacak.", 0, 0, 0, 22),
    offer(8, "Sevgi V.", 2, 13200, 10, "10:45", "Aylık içerik planını onayladı.", 12, 16, 15),
    offer(9, "Fırat G.", 1, 21800, 8, "16:05", "Sitede randevu formu da istiyor.", 9, 15),
    offer(10, "Birsen Ö.", 0, 7500, 5, "11:30", "Mağaza çekimi tamamlandı.", 6, 12, 12),
    offer(11, "Müge N.", 3, 12600, 3, "10:25", "Baskı için son dosya teslim edildi.", 5, 10, 9),
    offer(12, "Emir K.", 2, 11000, 2, "09:50", "İlk ayın takvimini ilettik.", 3, 10, 8),
  ];
  const prospects = [
    ["Pelin Ş.", 3, 15000, "Kış koleksiyonu için 24 sayfa istiyor."],
    ["Arif E.", 1, 21000, "Sitede iki dil olacak."],
    ["Damla Y.", 0, 9800, "Yeni konut projesini tanıtacak."],
    ["Güven A.", 2, 14750, "Haftada üç paylaşım planlıyor."],
  ];
  const target = 150000;
  const overdue = (x) => x.signed && !x.paid && x.due < today;
  const toCall = (x) => !x.signed && !x.called && x.call >= today && x.call <= today + 2;
  const approval = (x) => button("flip", x.id, x.signed ? "Onaylandı" + icon("check") : "Bekliyor" + icon("next"),
    x.signed ? "good" : "amber", x.name + (x.signed ? " · Onaylandı · Onayı kaldır" : " · Bekliyor · Onayla"));
  let noteId = 0;
  function dealsRender() {
    const won = offers.filter((x) => x.signed), waiting = offers.filter((x) => !x.signed);
    const calls = offers.filter(toCall), late = offers.filter(overdue);
    const total = sum(won), pending = sum(waiting), collected = sum(won.filter((x) => x.paid));
    const progress = ratio(total, target);
    const goal = `<div class="goal-info">${line("Aylık gelir hedefi", money(total) + " / " + money(target))}
      ${bar(progress)}<small>${total >= target ? "Hedefe ulaştınız." : "Hedefe " + money(target - total) + " kaldı."} Onaylanan teklifler esas alınır.</small></div>`;
    if (page === 0) {
      const breakdown = jobs.map((label, i) => {
        const rows = won.filter((x) => x.job === i);
        return [label, sum(rows), rows.length];
      });
      return stats([
        ["Aylık gelir hedefi", "%" + progress, money(target) + " hedef", "target", progress],
        ["Onaylanan", money(total), won.length + " sözleşme", "check"],
        ["Bekleyen teklif", money(pending), waiting.length + " teklif", "clock"],
        ["Geciken ödeme", money(sum(late)), late.length + " vade geçti", "warn"],
        ["Onay oranı", percent(won.length, offers.length), offers.length + " teklif içinde"],
        ["Yeni aday", offers.filter((x) => x.day >= 14).length, "Son 5 günde"],
        ["Aranacak", calls.length, "İki gün içinde"],
        ["Ortalama teklif", mean(total + pending, offers.length), "Son teklifler"],
      ]) + split(bars("Onaylanan işler", breakdown, "teklif"),
        box("Bekleyen teklifler", list(waiting.slice(0, 3).map((x) =>
          `<li>${avatar(x.name)}${detail(x.name, jobs[x.job] + " · " + money(x.amount))}${approval(x)}</li>`),
          "Tüm teklifler onaylandı."), link(1, "Tümü")), "summary") +
        notice(2, "Ödeme takvimi", `${money(collected)} alındı · ${money(total - collected)} bekleniyor`, "calendar");
    }
    if (page === 2) {
      const rows = won.filter((x) => [true, !x.paid, overdue(x), x.paid][filter]).sort((a, b) => a.due - b.due);
      return split(box("Sözleşme ve ödeme tarihleri", list(rows.map((x) => `<li class="wrap">
        ${detail(x.name + " · " + money(x.amount), `${jobs[x.job]} · Sözleşme ${date(x.signed)}<br>Ödeme ${date(x.due)} · ${x.paid ? date(x.paid) + " alındı" : overdue(x) ? `<b class="loss">${today - x.due} gün gecikti</b>` : "Bekliyor"}`)}
        ${button("paid", x.id, x.paid ? "Geri al" : "Tahsil et", x.paid ? "" : "soft", x.name + (x.paid ? " tahsilatı geri al" : " tahsil et"))}</li>`)),
        picker(["Tümü", "Bekliyor", "Geciken", "Ödendi"], "Ödeme durumu")),
      box("Tahsilat özeti", line("Onaylanan", money(total)) + line("Tahsil edilen", money(collected)) +
        line("Bekleyen ödeme", money(total - collected), "total") + line("Geciken kısım", money(sum(late))) + goal), "work");
    }
    const rows = offers.filter((x) => [true, !x.signed, x.signed, toCall(x), x.day >= 14][filter]);
    return split(box("Teklifler ve görüşme notları", list(rows.map((x) =>
      `<li class="offer">${detail(x.name + " · " + money(x.amount), `${jobs[x.job]} · ${date(x.day)} ${x.time}`)}
        ${approval(x)}
        ${noteId === x.id ? `<form id="demoNote" class="wide" autocomplete="off">
          <label>Görüşme notu<textarea name="note" rows="2" maxlength="240">${esc(x.note)}</textarea></label>
          <div class="actions">${button("cancel", x.id, "Vazgeç")}<button class="primary" type="submit">Uygula</button></div></form>`
        : `<p class="wide hint">${esc(x.note)}</p>
          <div class="wide actions">${button("note", x.id, icon("edit") + "Notu düzenle", "link", x.name + " görüşme notunu düzenle")}
          ${x.signed ? badge("Vade " + date(x.due)) : button("call", x.id, x.called ? "Arandı ✓" : date(x.call) + " · Aradım", "soft", x.name + (x.called ? " aramayı geri al" : " arandı olarak işaretle"))}</div>`}
      </li>`)), picker(["Tümü", "Bekliyor", "Onaylandı", "Yakında aranacak", "Yeni aday"], "Teklif durumu")),
      box("Aylık hedef", goal + line("Bekleyen teklif", money(pending)) +
        `<p class="hint">Duruma dokunarak onaylayın. Sözleşme bugün başlar, ödeme yedi gün sonra yapılır. Onay kaldırılırsa ödeme de iptal edilir.</p>` + link(2, "Ödemeleri gör")), "work");
  }
  function dealsAct(act, id) {
    noteId = 0;
    if (act === "new") {
      const extra = prospects.shift();
      if (!extra) return toast("Tüm örnek teklifler eklendi.");
      const [name, job, amount, note] = extra;
      offers.unshift(offer(offers.length + 1, name, job, amount, today, stamp, note, 0, 0, 0, 19));
      filter = 0;
      toast(name + " · " + money(amount) + " teklif eklendi.");
      return;
    }
    const x = offers.find((row) => row.id === id);
    if (act === "flip") {
      x.signed = x.signed ? 0 : today;
      x.due = x.signed ? today + 7 : 0;
      x.paid = 0;
      x.call = x.call || today;
      toast(x.name + (x.signed ? " · Teklif onaylandı." : " · Teklif yeniden bekliyor."));
    } else if (act === "paid") {
      x.paid = x.paid ? 0 : today;
      toast(x.paid ? money(x.amount) + " tahsil edildi." : "Tahsilat geri alındı.");
    } else if (act === "call") {
      x.called = !x.called;
      toast(x.called ? "Görüşme işaretlendi." : "Arama yeniden planlandı.");
    } else if (act === "note") {
      noteId = id;
      return "#demoNote textarea";
    } else if (act === "cancel") return selector("note", id);
  }


  const demos = {
    cafe: {
      title: "Butik Kafe", label: "Kafe", full: "Kafe ve market",
      preset: "Kafe / Restoran Kasa ve Stok Paneli",
      pages: [["Kasa", "wallet"], ["Stok ve borçlar", "box"]],
      quick: "Satış", render: cafeRender, act: cafeAct,
    },
    salon: {
      title: "Kuaför Salonu", label: "Kuaför", full: "Kuaför ve klinik",
      preset: "Randevu ve Müşteri Takip Paneli",
      pages: [["Randevular", "calendar"], ["Müşteriler", "clients"]],
      quick: "Randevu", render: salonRender, act: salonAct,
    },
    shop: {
      title: "Seramik Atölyesi", label: "Mağaza", full: "Mağaza ve e-ticaret",
      preset: "Sipariş ve Kargo Takip Paneli",
      pages: [["Siparişler", "box"], ["İade ve değişim", "back"]],
      quick: "Sipariş", render: shopRender, act: shopAct,
    },
    deals: {
      title: "Dijital Ajans", label: "Ajans", full: "Ajans ve emlak",
      preset: "Müşteri ve Teklif Takip Paneli",
      pages: [["Teklifler", "receipt"], ["Ödemeler", "wallet"]],
      quick: "Teklif", render: dealsRender, act: dealsAct,
    },
  };
  let cur = "cafe";
  const keys = Object.keys(demos);
  const selector = (act, id) => `[data-act="${act}"][data-i="${id}"]`;
  function paint(focus, reset = false, fallback) {
    const top = reset ? 0 : body.scrollTop;
    body.innerHTML = demos[cur].render();
    body.scrollTop = top;
    if (!focus) return;
    const el = body.querySelector(focus) || (fallback && body.querySelector(fallback))
      || body.querySelector("[data-field=filter]") || body;
    el.focus({ preventScroll: true });
    const rect = el.getBoundingClientRect(), frame = body.getBoundingClientRect();
    if (el !== body && (rect.top < frame.top + 4 || rect.bottom > frame.bottom - 4 || rect.bottom > window.innerHeight)) {
      el.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }
  function choose(listEl, index, panel) {
    [...listEl.children].forEach((b, i) => {
      b.tabIndex = i === index ? 0 : -1;
      b.setAttribute("aria-selected", String(i === index));
    });
    panel.setAttribute("aria-labelledby", listEl.children[index].id);
  }
  function switchPage(index) {
    filter = 0;
    editing = -1;
    noteId = 0;
    page = index;
    choose(views, page, body);
    toast();
  }
  function selectDemo(key) {
    cur = key;
    const d = demos[key];
    dlg.dataset.preset = d.preset;
    dlg.querySelector("#demoTitle").textContent = d.title;
    dlg.querySelector("#demoIcon").innerHTML = icon(key);
    quick.innerHTML = icon("plus") + d.quick;
    quick.dataset.act = { cafe: "sale", salon: "add", shop: "order", deals: "new" }[key];
    quick.setAttribute("aria-label", key === "cafe" ? "Hızlı satış" : "Yeni " + d.quick.toLocaleLowerCase("tr") + " ekle");
    choose(tabs, keys.indexOf(key), dlg.querySelector("#demoPanel"));
    views.innerHTML = [["Özet", "overview"], ...d.pages].map(([label, symbol], i) =>
      `<button type="button" role="tab" id="demoView${i}" aria-controls="demoBody">${icon(symbol)}${label}</button>`).join("");
    switchPage(0);
    paint(null, true);
  }
  tabs.innerHTML = keys.map((k) =>
    `<button type="button" role="tab" id="demo-${k}" data-demo="${k}" aria-label="${demos[k].full}" aria-controls="demoPanel">${icon(k)}${demos[k].label}</button>`).join("");

  for (const listEl of [tabs, views]) {
    listEl.addEventListener("click", (event) => {
      const b = event.target.closest("button");
      if (!b) return;
      if (listEl === tabs) selectDemo(b.dataset.demo);
      else {
        switchPage([...views.children].indexOf(b));
        paint(null, true);
      }
      b.focus({ preventScroll: true });
    });
    listEl.addEventListener("keydown", (e) => {
      const count = listEl.children.length, i = [...listEl.children].indexOf(e.target);
      const next = { ArrowRight: (i + 1) % count, ArrowLeft: (i + count - 1) % count, Home: 0, End: count - 1 }[e.key];
      if (typeof next === "number") {
        e.preventDefault();
        listEl.children[next].click();
      }
    });
  }

  quick.addEventListener("click", () => {
    if (cur === "cafe") {
      if (page !== 0) switchPage(0);
      paint(selector("sell", 0));
      toast("Ödeme türünü seçin, satılan ürüne dokunun.");
    } else if (cur === "salon") {
      const free = available();
      const id = free === -1 ? slots.indexOf(null) : free;
      if (id < 0) return toast("Tüm saatler dolu.");
      switchPage(1);
      paint(salonAct("add", id));
    } else {
      if (page === 2) switchPage(1);
      demos[cur].act(cur === "shop" ? "order" : "new");
      const added = cur === "shop" ? selector("step", orders[0].id) : selector("flip", offers[0].id);
      paint(page === 1 ? added : null, true);
    }
  });
  body.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    const act = el.dataset.act, id = +el.dataset.i;
    if (act === "view") {
      switchPage(id);
      paint(null, true);
      views.children[id].focus();
      return;
    }
    const focus = demos[cur].act(act, id);
    // İşlem düğmesi kalktıysa odağı aynı satırda veya sıradaki işlemde tut.
    const fallback = page ? `[data-row="${act}-${id}"]` : `[data-act="${act}"]:not(:disabled)`;
    paint(focus || selector(act, id) + ":not(:disabled)", act === "edit", fallback);
  });
  body.addEventListener("change", (e) => {
    if (e.target.dataset.field === "method") card = !!+e.target.value;
    if (e.target.dataset.field === "filter") {
      filter = +e.target.value;
      editing = -1;
      noteId = 0;
      paint("[data-field=filter]");
    }
  });
  body.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "demoEdit") updateSlot(e.target);
    if (e.target.id === "demoNote") {
      const id = noteId;
      offers.find((x) => x.id === id).note = e.target.elements.note.value.trim();
      noteId = 0;
      paint(selector("note", id));
      toast("Görüşme notu güncellendi.");
    }
  });

  function open(key) {
    selectDemo(key);
    document.documentElement.classList.add("modal-open");
    dlg.showModal();
    body.scrollTop = 0;
    tabs.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
  }
  document.querySelectorAll(".card-demo").forEach((b) => b.addEventListener("click", () => open(b.dataset.demo)));
  const wanted = new URLSearchParams(location.search).get("demo");
  if (keys.includes(wanted)) open(wanted);
  dlg.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.querySelector("#demoClose").addEventListener("click", () => dlg.close());
  dlg.querySelector("#demoAsk").addEventListener("click", () => {
    const preset = dlg.dataset.preset;
    dlg.close();
    document.querySelector(`.card-cta[data-preset="${preset}"]`)?.click();
  });
})();
