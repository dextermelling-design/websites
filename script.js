const status = document.getElementById("status");
const clock = document.getElementById("clock");
const ping = document.getElementById("ping");

let clicks = 0;

ping.addEventListener("click", () => {
  clicks += 1;
  status.textContent =
    clicks === 1
      ? "JS is running — local files loaded."
      : `Clicked ${clicks} times. Still good.`;
  status.classList.add("ok");
});

function tick() {
  const now = new Date();
  clock.textContent = now.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
  });
}

tick();
setInterval(tick, 1000);
