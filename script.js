// function runTrack(selector, direction, time) {
//   const track = document.querySelector(selector);
//   track.innerHTML += track.innerHTML;
//   const originalWidth = track.scrollWidth / 2;
//   track.style.setProperty("--move", `-${originalWidth}px`);
//   track.style.animation = `run-${direction} ${originalWidth} ${time}s linear infinite`;
// }

// window.onload = () => {
//   runTrack(".track-right", "right", 20);
//   runTrack(".track-left", "left", 50);
// };

function runTrack(selector, direction, time) {
  const track = document.querySelector(selector);
  track.innerHTML += track.innerHTML;
  const originalWidth = track.scrollWidth / 2;
  track.style.setProperty("--move", `-${originalWidth}px`);
  track.style.animation = `run-${direction} ${time}s linear infinite`;
}
window.onload = () => {
  runTrack(".track-right", "right", 60);
};

//batas
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-link").forEach((link) => {
  const linkPage = link.getAttribute("href");
  if (linkPage === currentPage) {
    link.classList.add("active");
    link.classList.add("underline");
  }
});

//batas

const navbar = document.querySelector(".navbar");
const navbarBrand = document.querySelector(".navbar-brand");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const underlineLinks = document.querySelector(".navbar .nav-link.underline");

window.onscroll = () => {
  if (window.scrollY > 20) {
    navbar.classList.add("sticky");
    navbarBrand.classList.add("white");
    underlineLinks.classList.add("white");
    navLinks.forEach((link) => {
      link.classList.add("white");
    });
  } else {
    navbar.classList.remove("sticky");
    navbarBrand.classList.remove("white");
    navLinks.forEach((link) => {
      link.classList.remove("white");
    });
  }
};

//batas
// const scriptURL = "https://script.google.com/macros/s/AKfycbweJTPgDGht9ZxDkdsn_sOScXmsMm6WN0GRuR_ok2JCTPfH9E8VOFEMqirIp61VNftt/exec";
// const form = document.forms["intrakurikuler"];
// const intraLoading = document.querySelector(".intra-loading");
// const intraKirim = document.querySelector(".intra-kirim");
// const intraAlert = document.querySelector(".intra-alert");

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   //tampil kan btn-loading dan hilangkan btn-kirim
//   intraLoading.classList.toggle("d-none");
//   intraKirim.classList.toggle("d-none");
//   setTimeout(() => {
//     intraLoading.classList.add("d-none");
//     intraKirim.classList.remove("d-none");
//     intraAlert.classList.remove("d-none");
//     form.reset();
//   }, 3000);
// });

//intrakurikuler
const scriptURL = "https://script.google.com/macros/s/AKfycbxqZQjN-Qz1ktNpdDAVTip-GLdWKA1kdmvQuAgJtZQAB7CcH8DjsoANwZEhRGEBbkSw/exec";
const form = document.forms["intrakurikuler"];
const intraLoading = document.querySelector(".intra-loading");
const intraKirim = document.querySelector(".intra-kirim");
const intraTutup = document.querySelector(".intra-tutup");
const intraAlert = document.querySelector(".intra-alert");

form.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  intraLoading.classList.remove("d-none");
  intraKirim.classList.add("d-none");
  intraTutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURL, {
    method: "POST",
    body: new FormData(form),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      intraLoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      intraKirim.classList.remove("d-none");
      intraTutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      intraAlert.classList.remove("d-none");
      intraAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        intraAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      form.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      intraLoading.classList.add("d-none");
      intraKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});

// public speaking
const scriptURLPublic = "https://script.google.com/macros/s/AKfycbzo9edx0Qxjh5jZzue4yzV6H33jp7JsHlFQSfa5C0PIo9LvW9FUvYQRY6SzC1ipPZ070A/exec";
const formPublic = document.forms["publicspeaking"];
const publicLoading = document.querySelector(".public-loading");
const publicKirim = document.querySelector(".public-kirim");
const publicTutup = document.querySelector(".public-tutup");
const publicAlert = document.querySelector(".public-alert");

formPublic.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  publicLoading.classList.remove("d-none");
  publicKirim.classList.add("d-none");
  publicTutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURLPublic, {
    method: "POST",
    body: new FormData(formPublic),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      publicLoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      publicKirim.classList.remove("d-none");
      publicTutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      publicAlert.classList.remove("d-none");
      publicAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        publicAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      formPublic.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      publicLoading.classList.add("d-none");
      publicKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});

//Iptek
const scriptURLiptek = "https://script.google.com/macros/s/AKfycbz2t1OapsB2YO0mKtkQtnn3b3C3rsiO87npIpyXAW6rx8jCCSWfaaweOsOiTE4xW8Fyvg/exec";
const formiptek = document.forms["iptek"];
const iptekLoading = document.querySelector(".iptek-loading");
const iptekKirim = document.querySelector(".iptek-kirim");
const iptekTutup = document.querySelector(".iptek-tutup");
const iptekAlert = document.querySelector(".iptek-alert");

formiptek.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  iptekLoading.classList.remove("d-none");
  iptekKirim.classList.add("d-none");
  iptekTutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURLiptek, {
    method: "POST",
    body: new FormData(formiptek),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      iptekLoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      iptekKirim.classList.remove("d-none");
      iptekTutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      iptekAlert.classList.remove("d-none");
      iptekAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        iptekAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      formiptek.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      iptekLoading.classList.add("d-none");
      iptekKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});

//Literasi
const scriptURLliterasi = "https://script.google.com/macros/s/AKfycbwZiRiOVCSzfeg6jiPLJOdkGsq_JK4dwKF7lqxxYBsjP2HF_N7Ph8FB_VAEZdjrTcu1/exec";
const formliterasi = document.forms["literasi"];
const literasiLoading = document.querySelector(".literasi-loading");
const literasiKirim = document.querySelector(".literasi-kirim");
const literasiTutup = document.querySelector(".literasi-tutup");
const literasiAlert = document.querySelector(".literasi-alert");

formliterasi.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  literasiLoading.classList.remove("d-none");
  literasiKirim.classList.add("d-none");
  literasiTutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURLliterasi, {
    method: "POST",
    body: new FormData(formliterasi),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      literasiLoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      literasiKirim.classList.remove("d-none");
      literasiTutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      literasiAlert.classList.remove("d-none");
      literasiAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        literasiAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      formliterasi.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      literasiLoading.classList.add("d-none");
      literasiKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});

//Canva
const scriptURLcanva = "https://script.google.com/macros/s/AKfycbxy2sYiYI64G4bRpnWf9t0V2TFY21atua02JLFKl0q3LoMzyCazGZ3NQqS9rTqca6XcOA/exec";
const formcanva = document.forms["canva"];
const canvaLoading = document.querySelector(".canva-loading");
const canvaKirim = document.querySelector(".canva-kirim");
const canvaTutup = document.querySelector(".canva-tutup");
const canvaAlert = document.querySelector(".canva-alert");

formcanva.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  canvaLoading.classList.remove("d-none");
  canvaKirim.classList.add("d-none");
  canvaTutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURLcanva, {
    method: "POST",
    body: new FormData(formcanva),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      canvaLoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      canvaKirim.classList.remove("d-none");
      canvaTutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      canvaAlert.classList.remove("d-none");
      canvaAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        canvaAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      formcanva.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      canvaLoading.classList.add("d-none");
      canvaKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});

//Poster
const scriptURLposter = "https://script.google.com/macros/s/AKfycbxK8KUhkWgVNpIMNNfdrq9W8x7qgdOPqRYVGdTf67vyfv9V7SvFwLXYBjwLQcS-H1nS/exec";
const formposter = document.forms["poster"];
const posterLoading = document.querySelector(".poster-loading");
const posterKirim = document.querySelector(".poster-kirim");
const posterTutup = document.querySelector(".poster-tutup");
const posterAlert = document.querySelector(".poster-alert");

formposter.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  posterLoading.classList.remove("d-none");
  posterKirim.classList.add("d-none");
  posterTutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURLposter, {
    method: "POST",
    body: new FormData(formposter),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      posterLoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      posterKirim.classList.remove("d-none");
      posterTutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      posterAlert.classList.remove("d-none");
      posterAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        posterAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      formposter.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      posterLoading.classList.add("d-none");
      posterKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});

//CalistungA
const scriptURLcalistungA = "https://script.google.com/macros/s/AKfycbw6w6mqDW5QCy9GzrHF-0CSDhuKSHPcfUpj676w55nkyvpbMI8iVyVQXLfWXIoV9ZP9/exec";
const formcalistungA = document.forms["calistungA"];
const calistungALoading = document.querySelector(".calistungA-loading");
const calistungAKirim = document.querySelector(".calistungA-kirim");
const calistungATutup = document.querySelector(".calistungA-tutup");
const calistungAAlert = document.querySelector(".calistungA-alert");

formcalistungA.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  calistungALoading.classList.remove("d-none");
  calistungAKirim.classList.add("d-none");
  calistungATutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURLcalistungA, {
    method: "POST",
    body: new FormData(formcalistungA),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      calistungALoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      calistungAKirim.classList.remove("d-none");
      calistungATutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      calistungAAlert.classList.remove("d-none");
      calistungAAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        calistungAAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      formcalistungA.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      calistungALoading.classList.add("d-none");
      calistungAKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});

//Calistung B

const scriptURLcalistungB = "https://script.google.com/macros/s/AKfycbwaLNzPyou-Axm9ROvH4snYnh8mjox6-tg7VIg6liInLhQ9QX6UczvRuUpS8MGOinT8kA/exec";
const formcalistungB = document.forms["calistungB"];
const calistungBLoading = document.querySelector(".calistungB-loading");
const calistungBKirim = document.querySelector(".calistungB-kirim");
const calistungBTutup = document.querySelector(".calistungB-tutup");
const calistungBAlert = document.querySelector(".calistungB-alert");

formcalistungB.addEventListener("submit", (e) => {
  // Jangan reload halaman
  e.preventDefault();

  // Tampilkan loading
  calistungBLoading.classList.remove("d-none");
  calistungBKirim.classList.add("d-none");
  calistungBTutup.classList.add("d-none");

  // KIRIM DATA KE GOOGLE APPS SCRIPT
  fetch(scriptURLcalistungB, {
    method: "POST",
    body: new FormData(formcalistungB),
  })
    .then((response) => response.json())

    .then((response) => {
      console.log("Berhasil:", response);

      // Sembunyikan loading
      calistungBLoading.classList.add("d-none");

      // Tampilkan tombol Kirim
      calistungBKirim.classList.remove("d-none");
      calistungBTutup.classList.remove("d-none");

      // Tampilkan pesan berhasil
      calistungBAlert.classList.remove("d-none");
      calistungBAlert.classList.add("bounce");
      //hilangkan alert
      setTimeout(() => {
        calistungBAlert.classList.add("d-none");
      }, 6000);

      // Kosongkan form
      formcalistungB.reset();
    })

    .catch((error) => {
      console.error("Error:", error);

      calistungBLoading.classList.add("d-none");
      calistungBKirim.classList.remove("d-none");

      alert("Data gagal dikirim!");
    });
});
