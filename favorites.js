document.getElementById("year").textContent = new Date().getFullYear();

$(function () {
  const likedCars = JSON.parse(localStorage.getItem("likedCars")) || [];

  if (likedCars.length === 0) {
    $("#favoritesGrid").html("<p class='text-center'>You have no favorite cars yet.</p>");
    return;
  }

  const cars = {
    "tesla-model-3": { name:"Tesla Model 3", img:"img/tesla3.webp", price:"$31,900", info:["Electric","2022","30,000 km"] },
    "teslay": { name:"Tesla Model Y", img:"img/teslay.webp", price:"$25,500", info:["SUV","2021","45,000 km"] },
    "taycan": { name:"Porche Taycan", img:"img/taycan.webp", price:"$19,900", info:["Sedan","2019","75,000 km"] },
    "gle": { name:"Mercedes-Benz GLE", img:"img/gle.jpg", price:"$25,500", info:["SUV","2021","45,000 km"] },
    "x5": { name:"BMW X5", img:"img/x5.webp", price:"$25,500", info:["SUV","2021","45,000 km"] },
    "q7": { name:"Audi Q7", img:"img/q7.webp", price:"$25,500", info:["SUV","2021","45,000 km"] },
    "gt": { name:"Mercedes-Benz AMG GT", img:"img/amggt.webp", price:"$25,500", info:["Sedan","2021","45,000 km"] },
    "m5": { name:"BMW M5", img:"img/m5.webp", price:"$25,500", info:["Sedan","2021","45,000 km"] },
    "camry": { name:"Toyota Camry", img:"img/camry.webp", price:"$25,500", info:["Sedan","2021","45,000 km"] }
  };

  likedCars.forEach(id => {
    const car = cars[id];
    if (!car) return;

    $("#favoritesGrid").append(`
      <div class="col-12 col-sm-6 col-lg-4">
        <div class="card h-100 shadow-sm">
          <img src="${car.img}" class="card-img-top">
          <div class="card-body">
            <h5>${car.name}</h5>
            <p class="text-muted small">${car.info.join(" • ")}</p>
            <p class="fw-semibold">${car.price}</p>
          </div>
        </div>
      </div>
    `);
  });
});
