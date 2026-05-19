document.getElementById("year").textContent = new Date().getFullYear();

$(function () {
  const features = [
    {
      title: "Smart Filters",
      desc: "Search cars by type, brand, or price.",
      img: "f1.webp"
    },
    {
      title: "Photo Gallery",
      desc: "High-quality images for every car listing.",
      img: "f2.webp"
    },
    {
      title: "Responsive Design",
      desc: "Perfect look on any device.",
      img: "f3.webp"
    }
  ];

  let index = 0;

  $("#nextFeature").on("click", function () {
    $("#feature-box").fadeOut(300, function () {
      index = (index + 1) % features.length;

      $("#feature-img").hide().attr("src", features[index].img).fadeIn(400);
      $("#feature-title").hide().text(features[index].title).fadeIn(400);
      $("#feature-desc").hide().text(features[index].desc).fadeIn(300);

      $("#feature-box").fadeIn(300);
    });
  });
});
