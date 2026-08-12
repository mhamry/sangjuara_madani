const tombolAlerts = document.querySelectorAll(".tombolAlert");

tombolAlerts.forEach((tombolAlert) => {
  tombolAlert.addEventListener("click", function (e) {
    e.preventDefault();

    tombolAlert.removeAttribute("data-toggle");
    tombolAlert.removeAttribute("data-target");

    Swal.fire({
      title: "Mohon Maaf",
      text: "Pendaftaran Pelatihan sudah ditutup.",
      icon: "warning",
      confirmButtonText: "Saya Mengerti",
    });
  });
});
