document.getElementById("year").textContent = new Date().getFullYear();

function getQueryParam(key) {
  return new URL(window.location.href).searchParams.get(key);
}

$(function () {
  const id = getQueryParam("id");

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

  const car = cars[id];

  if (!car) {
    $("#detailsContent").html(`<p class="text-danger text-center">Car not found.</p>`);
    return;
  }

  $("#detailsContent").html(`
    <div class="col-md-6">
      <img src="${car.img}" class="img-fluid rounded shadow-sm">
    </div>
    <div class="col-md-6">
      <h2>${car.name}</h2>
      <p class="fs-5 fw-semibold">${car.price}</p>
      <ul class="list-group mb-3">
        ${car.info.map(i => `<li class="list-group-item">${i}</li>`).join("")}
      </ul>
      <button id="likeDetail" class="btn btn-primary mb-3" data-car="${id}">Like ❤️</button>
      <br>
      <a href="cars.html" class="btn btn-outline-secondary">Back</a>
    </div>
  `);

  // кнопка лайк на странице details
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
});
