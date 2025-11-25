const maskCircle = document.getElementById("maskCircle");

document.addEventListener("mousemove", e => {
  // Move the mask circle
  maskCircle.setAttribute("cx", e.clientX);
  maskCircle.setAttribute("cy", e.clientY);
});