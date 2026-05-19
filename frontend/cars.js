document.getElementById("year").textContent = new Date().getFullYear();

let allCars = [];

function renderCars(cars) {
  const carGrid = document.getElementById("carGrid");
  carGrid.innerHTML = "";

  let likedCars = JSON.parse(localStorage.getItem("likedCars")) || [];

  cars.forEach((car) => {
    const isLiked = likedCars.includes(car.id);

    const card = document.createElement("div");
    card.className = `col-12 col-sm-6 col-lg-4 car-card`;
    card.setAttribute("data-type", car.type);

    card.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${car.image}" class="card-img-top" alt="${car.name}">
        <div class="card-body">
          <h5 class="card-title">${car.name}</h5>
          <p class="text-muted small">${car.typeLabel} • ${car.year} • ${car.km}</p>
          <p class="fw-semibold">$${car.price}</p>
          <a href="details.html?id=${car.id}" class="btn btn-primary w-100">View Details</a>
          <button class="btn ${isLiked ? "btn-danger" : "btn-outline-primary"} w-100 mt-2 like-btn" data-car="${car.id}">
            ${isLiked ? "Liked ❤️" : "Like"}
          </button>
        </div>
      </div>
    `;

    carGrid.appendChild(card);
  });
}

fetch("http://localhost:5000/api/cars")
  .then((response) => response.json())
  .then((data) => {
    allCars = data;
    renderCars(allCars);
  })
  .catch((error) => {
    console.error("Error loading cars:", error);
  });

$(document).on("click", ".filter-btn", function () {
  const filter = $(this).data("filter");
  $(".filter-btn").removeClass("active");
  $(this).addClass("active");

  if (filter === "all") {
    renderCars(allCars);
  } else {
    const filteredCars = allCars.filter((car) => car.type === filter);
    renderCars(filteredCars);
  }
});

$(document).on("click", ".like-btn", function () {
  const carId = $(this).data("car");

  let likedCars = JSON.parse(localStorage.getItem("likedCars")) || [];

  if (likedCars.includes(carId)) {
    likedCars = likedCars.filter((id) => id !== carId);
  } else {
    likedCars.push(carId);
  }

  localStorage.setItem("likedCars", JSON.stringify(likedCars));

  const activeFilter = $(".filter-btn.active").data("filter");
  if (activeFilter === "all") {
    renderCars(allCars);
  } else {
    renderCars(allCars.filter((car) => car.type === activeFilter));
  }
});