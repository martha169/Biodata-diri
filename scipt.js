// JAVASCRIPT - UMUR OTOMATIS
// Ganti tanggal di sini kalau salah: format YYYY-MM-DD
const tanggalLahir = "2003-05-16";

function hitungUmur(tgl){
  const lahir = new Date(tgl);
  const sekarang = new Date();
  let umur = sekarang.getFullYear() - lahir.getFullYear();
  // kalau belum ulang tahun tahun ini, kurangi 1
  if(sekarang < new Date(sekarang.getFullYear(), lahir.getMonth(), lahir.getDate())){
    umur--;
  }
  return umur;
}

// Tampilkan umur + sapaan otomatis
document.getElementById("umur").textContent = hitungUmur(tanggalLahir);
document.getElementById("sapaan").innerHTML = "Halo, saya <b>Martha Batdjedelik</b> - Umur " + hitungUmur(tanggalLahir) + " tahun, dari Saumlaki, tinggal di Mimika";
document.getElementById("tahun").textContent = new Date().getFullYear();

// Fitur cari - sembunyikan baris yang tidak cocok
function cariData(){
  let kata = document.getElementById("cari").value.toLowerCase();
  let semuaBaris = document.querySelectorAll("table tr");
  semuaBaris.forEach(function(baris){
    let teks = baris.textContent.toLowerCase();
    if(teks.includes(kata)){ baris.style.display = ""; }
    else { baris.style.display = "none"; }
  });
}