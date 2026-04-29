const card = document.querySelector(".card");

card?.addEventListener("mousemove", (event) => {
  const { width, height, left, top } = card.getBoundingClientRect();
  const x = (event.clientX - left - width / 2) / (width / 2);
  const y = (event.clientY - top - height / 2) / (height / 2);

  card.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
});

card?.addEventListener("mouseleave", () => {
  card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
});
