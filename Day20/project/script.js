function timing() {
  let timer = document.getElementById("first");
  let now = new Date();
  let indianTime = now.toLocaleTimeString();
  timer.innerHTML = indianTime;
}

setInterval(timing,1000)
let timer = document.getElementById("first");
timer.style.fontSize = "100px";
timer.style.display = "flex";
timer.style.justifyContent = "center";
timer.style.alignItems = "center";
// timer.style.height = "100vh";
