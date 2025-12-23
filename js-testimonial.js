const testimonials = [
  "Koristimo modernu CNC opremu za preciznu i pouzdanu proizvodnju metalnih komponenti.",
  "Naši CNC strojevi omogućuju obradu složenih geometrija uz vrhunsku točnost.",
  "Radimo s različitim materijalima i jamčimo visoku kvalitetu završne obrade."
];

let index = 0;
const text = document.getElementById("testimonial-text");

document.getElementById("next").onclick = () => {
  index = (index + 1) % testimonials.length;
  changeText();
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + testimonials.length) % testimonials.length;
  changeText();
};

function changeText() {
  text.style.opacity = 0;
  setTimeout(() => {
    text.textContent = testimonials[index];
    text.style.opacity = 1;
  }, 300);
}
