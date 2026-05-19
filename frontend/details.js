document.getElementById("year").textContent = new Date().getFullYear();

function getQueryParam(key) {
  return new URL(window.location.href).searchParams.get(key);
}

$(function () {
  const id = getQueryParam("id");

  if (!id) {
    $("#detailsContent").html(`<p class="text-danger text-center">Car ID not found in URL.</p>`);
    return;
  }

  fetch(`http://localhost:5000/api/cars/${id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Car not found");
      }
      return response.json();
    })
    .then(car => {
      let likedCars = JSON.parse(localStorage.getItem("likedCars")) || [];
      const isLiked = likedCars.includes(id);

      $("#detailsContent").html(`
        <div class="col-md-6">
          <img src="${car.image}" alt="${car.name}" class="img-fluid rounded shadow-sm">
        </div>
        <div class="col-md-6">
          <h2>${car.name}</h2>
          <p class="fs-5 fw-semibold">$${car.price}</p>
          <ul class="list-group mb-3">
            <li class="list-group-item"><strong>Category:</strong> ${car.typeLabel}</li>
            <li class="list-group-item"><strong>Year:</strong> ${car.year}</li>
            <li class="list-group-item"><strong>Mileage:</strong> ${car.km}</li>
          </ul>

          <button id="likeDetail" class="btn ${isLiked ? "btn-danger" : "btn-primary"} mb-3" data-car="${id}">
            ${isLiked ? "Liked ✔" : "Like ❤️"}
          </button>
          <br>
          <a href="cars.html" class="btn btn-outline-secondary">Back</a>
        </div>
      `);

      $("#likeDetail").on("click", function () {
        let likedCars = JSON.parse(localStorage.getItem("likedCars")) || [];

        if (likedCars.includes(id)) {
          likedCars = likedCars.filter(c => c !== id);
          $(this).removeClass("btn-danger").addClass("btn-primary").text("Like ❤️");
        } else {
          likedCars.push(id);
          $(this).removeClass("btn-primary").addClass("btn-danger").text("Liked ✔");
        }

        localStorage.setItem("likedCars", JSON.stringify(likedCars));
      });
    })
    .catch(error => {
      $("#detailsContent").html(`<p class="text-danger text-center">Car not found.</p>`);
      console.error("Error loading car details:", error);
    });
});