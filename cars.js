// Показ текущего года в футере
document.getElementById("year").textContent = new Date().getFullYear();

// ======== Фильтрация машин ========
$(document).on("click", ".filter-btn", function () {
  const filter = $(this).data("filter"); // Получаем фильтр, по которому будем искать
  $(".filter-btn").removeClass("active");
  $(this).addClass("active");

  if (filter === "all") {
    $(".car-card").fadeIn(200); // Показываем все машины
  } else {
    $(".car-card").hide(); // Скрываем все
    $(`.car-card[data-type="${filter}"]`).fadeIn(200); // Показываем только те, которые соответствуют фильтру
  }
});

// ======== Логика для кнопки "Like" ========
$(document).on("click", ".like-btn", function () {
  const carId = $(this).data("car"); // Получаем ID машины

  let likedCars = JSON.parse(localStorage.getItem("likedCars")) || []; // Получаем избранные машины из localStorage

  // Если машина уже в избранном
  if (likedCars.includes(carId)) {
    likedCars = likedCars.filter(id => id !== carId); // Убираем из избранного
    $(this).removeClass("btn-danger").addClass("btn-outline-primary").text("Like");
  } else {
    likedCars.push(carId); // Добавляем в избранное
    $(this).removeClass("btn-outline-primary").addClass("btn-danger").text("Liked ❤️");
  }

  localStorage.setItem("likedCars", JSON.stringify(likedCars)); // Сохраняем обновлённый список в localStorage
});
