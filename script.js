const priceBody = document.getElementById("priceBody");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

let priceRows = [];

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(value);
}

function renderPrices(query = "") {
  const q = query.trim().toLowerCase();
  const filtered = priceRows.filter(item =>
    item.grade.toLowerCase().includes(q) ||
    (item.category || "").toLowerCase().includes(q)
  );

  priceBody.innerHTML = "";
  emptyState.hidden = filtered.length !== 0;

  if (!filtered.length) return;

  filtered.forEach(item => {
    const row = document.createElement("tr");
    const grade = document.createElement("td");
    const category = document.createElement("td");
    const price = document.createElement("td");
    grade.textContent = item.grade;
    category.textContent = item.category || "IC";
    price.textContent = rupiah(Number(item.price));
    row.append(grade, category, price);
    priceBody.appendChild(row);
  });
}

async function loadPrices() {
  try {
    const response = await fetch("./harga.json", { cache: "no-store" });
    if (!response.ok) throw new Error("File harga.json tidak ditemukan");
    const data = await response.json();
    priceRows = Array.isArray(data.prices) ? data.prices : [];
    document.getElementById("lastUpdated").textContent = data.lastUpdated || "Belum diisi";
    renderPrices();
  } catch (error) {
    priceBody.innerHTML = '<tr><td colspan="3" class="loading">Daftar harga belum dapat dimuat. Pastikan website dibuka melalui server/hosting dan file harga.json tersedia.</td></tr>';
    console.error(error);
  }
}

// WHATSAPP POPUP ZWETTA E-SCRAP

const waNumber = "62895428423781";

const waPopup = document.getElementById("waPopup");
const waToggle = document.getElementById("waToggle");
const waClose = document.getElementById("waClose");
const waStart = document.getElementById("waStart");

if (waPopup && waToggle && waClose && waStart) {

  // Membuka dan menutup popup
  waToggle.addEventListener("click", function () {
    waPopup.classList.toggle("active");
  });

  // Tombol tutup popup
  waClose.addEventListener("click", function () {
    waPopup.classList.remove("active");
  });

  // Mengarahkan pengunjung ke WhatsApp
  waStart.addEventListener("click", function () {
    const message = encodeURIComponent(
      "Halo ZWETTA E-SCRAP, saya ingin bertanya mengenai harga IC scrap."
    );

    window.open(
      "https://wa.me/" + waNumber + "?text=" + message,
      "_blank"
    );
  });

}

searchInput.addEventListener("input", event => renderPrices(event.target.value));
document.getElementById("year").textContent = new Date().getFullYear();
loadPrices();
