function tampilPromo() {
    alert("Promo Hari Ini: Diskon 30% untuk Semua Produk!");
  }
  
  function kirimPesan() {
    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const pesan = document.getElementById("pesan").value;
  
    if (nama && email && pesan) {
      alert(`Terima kasih, ${nama}! Pesan kamu sudah terkirim.`);
      return false; // mencegah reload halaman
    }
    alert("Silakan isi semua kolom.");
    return false;
  }
  