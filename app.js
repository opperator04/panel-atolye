// ============================================================
// KİŞİSEL AYARLAR (Yayına almadan önce burayı güncelleyin)
// ============================================================
const SITE_CONFIG = {
  formEndpoint: "https://api.web3forms.com/submit",
  web3formsKey: "dcaeee76-a0fb-4b60-88ae-cead4df8949c",
  whatsapp: "905306816087" // sayfada yazmaz, yalnızca WhatsApp düğmeleri kullanır
};

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const form = document.getElementById("panelRequestForm");
  const formSuccess = document.getElementById("formSuccess");
  const formError = document.getElementById("formError");
  const copySummaryBtn = document.getElementById("copySummaryBtn");
  const resetFormBtn = document.getElementById("resetFormBtn");
  const detailsInput = document.getElementById("details");
  const submitBtn = document.getElementById("submitBtn");

  let lastSummaryText = "";

  // Mobil menü aç/kapat
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Seçilen konuyu forma yaz: tek satır tutulur, önceki seçimin yerine geçer
  let autoChecked = [];
  function applyPreset(preset, features) {
    const line = `İlgilendiğim konu: ${preset}.\n`;
    detailsInput.value = line + detailsInput.value.replace(/^İlgilendiğim konu: .*\n?/, "");
    autoChecked.forEach((box) => (box.checked = false));
    autoChecked = Array.from(form.querySelectorAll('input[name="features"]')).filter(
      (box) => features.includes(box.value) && !box.checked
    );
    autoChecked.forEach((box) => (box.checked = true));
  }

  document.querySelectorAll(".card-cta, .card-cta-web").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyPreset(btn.dataset.preset, btn.dataset.features.split("|"));
      document.getElementById("talep-formu").scrollIntoView({ behavior: "smooth" });
      detailsInput.focus({ preventScroll: true });
    });
  });

  // Alt sayfalardan gelen konu (index.html?konu=stok#talep-formu)
  const topics = {
    stok: ["Stok Takip Paneli", ["Stok Takibi"]],
    randevu: ["Randevu Takip Paneli", ["Randevu / Müşteri"]],
    oto: ["Oto Servis Takip Paneli", ["Randevu / Müşteri"]],
    web: ["Web Sitesi / Online Mağaza", ["Web Sitesi / Online Mağaza"]]
  };
  const topicKey = new URLSearchParams(location.search).get("konu");
  if (form && Object.keys(topics).includes(topicKey)) applyPreset(...topics[topicKey]);

  // Telefon: en az 10 rakam
  const phoneInput = document.getElementById("phone");
  phoneInput?.addEventListener("input", () => {
    const digits = phoneInput.value.replace(/\D/g, "").length;
    phoneInput.setCustomValidity(digits >= 10 && digits <= 15 ? "" : "Telefon numaranızı başında 0 ile yazın, örn. 0532 123 45 67.");
  });

  // Form gönderimi
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const businessName = document.getElementById("businessName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const currentTool = document.getElementById("currentTool").value;
      const details = detailsInput.value.trim();
      const selectedFeatures = Array.from(
        form.querySelectorAll('input[name="features"]:checked')
      ).map((el) => el.value);

      lastSummaryText = [
        "Yeni Talep",
        "-----------------",
        `Ad Soyad: ${fullName}`,
        `İşletme: ${businessName}`,
        `Telefon: ${phone}`,
        email ? `E-posta: ${email}` : null,
        `İstenenler: ${selectedFeatures.length ? selectedFeatures.join(", ") : "Belirtilmedi"}`,
        `Mevcut Yöntem: ${currentTool || "Belirtilmedi"}`,
        `Detay: ${details || "Belirtilmedi"}`
      ]
        .filter(Boolean)
        .join("\n");

      formError.hidden = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Gönderiliyor...";
      try {
        const response = await fetch(SITE_CONFIG.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: SITE_CONFIG.web3formsKey,
            subject: `Yeni Talep: ${businessName}`,
            from_name: "PanelAtölye Talep Formu",
            botcheck: form.elements.botcheck.checked,
            fullName,
            businessName,
            phone,
            email,
            features: selectedFeatures.join(", "),
            currentTool,
            details
          })
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error("Form gönderilemedi.");

        // Başarı ekranı yalnızca servis teslimi onaylayınca açılır
        form.hidden = true;
        formSuccess.hidden = false;
        formSuccess.focus();
      } catch {
        formError.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Talebi Gönder";
      }
    });
  }

  // WhatsApp düğmeleri: form doldurulduysa talep özetini, yoksa kısa bir selamı taşır
  document.querySelectorAll("[data-whatsapp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.dataset.whatsapp === "ozet" && lastSummaryText
        ? lastSummaryText
        : "Merhaba, Panel Atölye sitesinden yazıyorum. İşletmem için bilgi almak istiyorum.";
      window.open(`https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  });

  // Özeti panoya kopyala
  if (copySummaryBtn) {
    copySummaryBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(lastSummaryText);
        const original = copySummaryBtn.textContent;
        copySummaryBtn.textContent = "Kopyalandı ✓";
        setTimeout(() => {
          copySummaryBtn.textContent = original;
        }, 2000);
      } catch {
        alert("Kopyalama başarısız oldu, lütfen metni elle kopyalayın.");
      }
    });
  }

  // Formu sıfırla
  if (resetFormBtn) {
    resetFormBtn.addEventListener("click", () => {
      form.reset();
      formSuccess.hidden = true;
      form.hidden = false;
    });
  }

  initCodeBackground();
});

// Gözü yormayan, hafif akan kod arka planı
function initCodeBackground() {
  const canvas = document.getElementById("codeBgCanvas");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  const snippets = [
    "const ciro = +18%;",
    "stok.kontrol()",
    "randevu => onay",
    "{ panel: 'özel' }",
    "kasa.ozet()",
    "siparis[7]",
    "01",
    "=>",
    "sync()",
    "rapor.hazir"
  ];

  let width = 0;
  let height = 0;
  let drops = [];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
    const count = Math.max(12, Math.floor(width / 95));
    drops = Array.from({ length: count }, (_, i) => ({
      x: (i + 0.5) * (width / count) + (Math.random() * 24 - 12),
      y: Math.random() * height,
      speed: 0.25 + Math.random() * 0.35,
      text: snippets[Math.floor(Math.random() * snippets.length)],
      alpha: 0.12 + Math.random() * 0.10
    }));
  }

  resize();
  window.addEventListener("resize", resize);

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.font = "500 12px ui-monospace, SFMono-Regular, Menlo, monospace";

    for (const d of drops) {
      ctx.fillStyle = `rgba(56, 189, 248, ${d.alpha})`;
      ctx.fillText(d.text, d.x, d.y);
      d.y += d.speed;
      if (d.y > height + 20) {
        d.y = -16;
        d.text = snippets[Math.floor(Math.random() * snippets.length)];
      }
    }
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}
