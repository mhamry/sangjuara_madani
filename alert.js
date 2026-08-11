const tombolPoster = document.querySelector(".tombolPoster");
tombolPoster.addEventListener("click", function (e) {
  e.preventDefault();

  tombolPoster.removeAttribute("data-toggle");
  tombolPoster.removeAttribute("data-target");

  Swal.fire({
    title: "Mohon Maaf",
    text: "Pendaftaran Pelatihan sudah ditutup.",
    icon: "warning",
    confirmButtonText: "Saya Mengerti",
  });
});
