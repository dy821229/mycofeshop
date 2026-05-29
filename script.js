const form = document.querySelector(".reserve-form");
const note = document.querySelector(".form-note");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  note.textContent = "已收到预约，我们会尽快与你确认。";
  form.reset();
});
