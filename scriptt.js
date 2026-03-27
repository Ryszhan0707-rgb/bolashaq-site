const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  alert(name + ", хабарламаңыз жіберілді!");
  form.reset();
});