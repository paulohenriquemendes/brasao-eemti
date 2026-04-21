const body = document.body;
const stage = document.getElementById("stage");

window.addEventListener("load", () => {
  requestAnimationFrame(() => body.classList.add("is-ready"));
});

const setTilt = (clientX, clientY) => {
  const bounds = stage.getBoundingClientRect();
  const offsetX = (clientX - bounds.left) / bounds.width - 0.5;
  const offsetY = (clientY - bounds.top) / bounds.height - 0.5;

  const rotateY = Math.max(-1, Math.min(1, offsetX)) * 7;
  const rotateX = Math.max(-1, Math.min(1, offsetY)) * 7;

  stage.style.setProperty("--hover-x", `${rotateY.toFixed(2)}deg`);
  stage.style.setProperty("--hover-y", `${rotateX.toFixed(2)}deg`);
};

stage.addEventListener("pointermove", (event) => {
  setTilt(event.clientX, event.clientY);
});

stage.addEventListener("pointerleave", () => {
  stage.style.setProperty("--hover-x", "0deg");
  stage.style.setProperty("--hover-y", "0deg");
});
