// Data agenda disimpan dalam array, lalu dicadangkan ke localStorage
let agenda = JSON.parse(localStorage.getItem("agenda")) || [];

function simpan() {
  localStorage.setItem("agenda", JSON.stringify(agenda));
}

// DOM: menggambar ulang isi tabel
function tampilkan() {
  const pilihan = document.getElementById("filter").value;
  const tbody = document.getElementById("isiTabel");
  tbody.textContent = "";

  for (let i = 0; i < agenda.length; i++) {
    const item = agenda[i];
    // continue: lewati data yang kategorinya tidak dipilih
    if (pilihan !== "Semua" && item.kategori !== pilihan) continue;

    const baris = document.createElement("tr");
    const kolom = [item.nama, item.kategori, item.tanggal, item.email + " / " + item.telepon, item.keterangan || "-"];
    for (const isi of kolom) {
      const sel = document.createElement("td");
      sel.textContent = isi; // textContent mencegah input dibaca sebagai HTML
      baris.appendChild(sel);
    }
    const tombol = document.createElement("button");
    tombol.className = "hapus";
    tombol.textContent = "Hapus";
    tombol.setAttribute("data-id", item.id);
    const aksi = document.createElement("td");
    aksi.appendChild(tombol);
    baris.appendChild(aksi);
    tbody.appendChild(baris);
  }

  if (tbody.children.length === 0) {
    $(tbody).html('<tr><td colspan="6">Belum ada agenda.</td></tr>');
  }
}

function beriPesan(teks, jenis) {
  $("#pesan").text(teks).attr("class", jenis).hide().fadeIn();
}

// Validasi: mengembalikan daftar kesalahan
function validasi(data) {
  const salah = [];
  $("#formAgenda .salah").removeClass("salah");
  function tandai(id, teks) {
    $("#" + id).addClass("salah");
    salah.push(teks);
  }
  if (!data.nama) tandai("nama", "Nama kegiatan wajib diisi.");
  if (!data.kategori) tandai("kategori", "Kategori wajib dipilih.");
  if (!data.tanggal) tandai("tanggal", "Tanggal wajib diisi.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) tandai("email", "Format email salah.");
  if (!/^08\d{8,11}$/.test(data.telepon)) tandai("telepon", "Nomor telepon tidak valid.");
  return salah;
}

$(function () {
  // Event: submit formulir (tambah data)
  document.getElementById("formAgenda").addEventListener("submit", function (e) {
    e.preventDefault();
    const data = { id: Date.now() };
    ["nama", "kategori", "tanggal", "email", "telepon", "keterangan"].forEach(function (k) {
      data[k] = $("#" + k).val().trim();
    });

    const salah = validasi(data);
    if (salah.length > 0) {
      beriPesan(salah.join(" "), "error");
      return;
    }
    agenda.push(data);
    simpan();
    tampilkan();
    this.reset();
    $("#hitung").text("0/150");
    beriPesan("Agenda berhasil disimpan!", "sukses");
  });

  // Event: hapus data
  $("#isiTabel").on("click", ".hapus", function () {
    if (!confirm("Hapus agenda ini?")) return;
    const id = Number($(this).attr("data-id"));
    $(this).closest("tr").fadeOut(function () {
      $(this).remove();
      agenda = agenda.filter(function (item) { return item.id !== id; });
      simpan();
      tampilkan();
    });
  });

  document.getElementById("filter").addEventListener("change", tampilkan);

  document.getElementById("keterangan").addEventListener("input", function () {
    const hitung = document.getElementById("hitung");
    hitung.textContent = this.value.length + "/150";
    hitung.style.color = this.value.length >= 140 ? "#b3261e" : "";
  });

  // Event jQuery tambahan: mouseenter dan mouseleave
  $("#isiTabel")
    .on("mouseenter", "tr", function () { $(this).addClass("sorot"); })
    .on("mouseleave", "tr", function () { $(this).removeClass("sorot"); });

  // Efek jQuery
  $("#btnPanduan").on("click", function () {
    $("#panduan").slideToggle();
    const terbuka = $(this).data("buka");
    $(this).data("buka", !terbuka).text(terbuka ? "Tampilkan Panduan" : "Sembunyikan Panduan");
  });

  // AJAX: mengambil data JSON
  $("#btnMuat").on("click", function () {
    $("#statusAjax").text("Memuat...").attr("class", "");
    $.getJSON("data/agenda.json")
      .done(function (hasil) {
        const daftar = $("#jadwalResmi").empty().hide();
        hasil.forEach(function (j) {
          daftar.append($("<li>").text(j.tanggal + (j.selesai ? " s.d. " + j.selesai : "") + " - " + j.nama + " (" + j.kategori + ")"));
        });
        daftar.fadeIn();
        $("#statusAjax").text("Jadwal berhasil dimuat.").attr("class", "sukses");
      })
      .fail(function () {
        $("#statusAjax").text("Gagal memuat jadwal.").attr("class", "error");
      });
  });

  tampilkan();
});
