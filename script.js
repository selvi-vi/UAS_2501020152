const tombolFilter = document.querySelectorAll('[data-filter]');
const itemLayanan = document.querySelectorAll('[data-kategori]');

tombolFilter.forEach((tombol) => {
  tombol.addEventListener('click', () => {
    const pilihan = tombol.dataset.filter;
    tombolFilter.forEach((t) => t.setAttribute('aria-pressed', String(t === tombol)));
    itemLayanan.forEach((item) => {
      item.hidden = pilihan !== 'semua' && item.dataset.kategori !== pilihan;
    });
  });
});

const formulir = document.getElementById('formulir');
const umpanBalik = document.getElementById('umpan-balik');

const aturan = {
  nama: (nilai) => (nilai ? '' : 'Nama wajib diisi.'),
  email: (nilai) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nilai) ? '' : 'Masukkan email yang valid, contoh nama@student.ac.id.'),
  topik: (nilai) => (nilai ? '' : 'Pilih satu topik.'),
  pesan: (nilai) => (nilai ? '' : 'Pesan wajib diisi.')
};

function periksa(nama) {
  const kolom = formulir.elements[nama];
  const galat = aturan[nama](kolom.value.trim());
  document.getElementById('galat-' + nama).textContent = galat;
  kolom.setAttribute('aria-invalid', String(Boolean(galat)));
  return !galat;
}

formulir.addEventListener('submit', (event) => {
  event.preventDefault();
  umpanBalik.textContent = '';

  const salah = Object.keys(aturan).filter((nama) => !periksa(nama));
  if (salah.length) {
    formulir.elements[salah[0]].focus();
    return;
  }

  const nama = formulir.elements.nama.value.trim();
  const topik = formulir.elements.topik.value;
  umpanBalik.textContent = `Terima kasih, ${nama}. Permintaan ${topik.toLowerCase()} sudah dicatat (simulasi).`;
  formulir.reset();
});

formulir.addEventListener('input', (event) => {
  if (event.target.getAttribute('aria-invalid') === 'true') periksa(event.target.name);
});
