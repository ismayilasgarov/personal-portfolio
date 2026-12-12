(() => {
const SpaceJourney = window.SpaceJourney = window.SpaceJourney || {};
const { destinations, dom, buildDestinationList, renderDestination, showCaption, FlightController } = SpaceJourney;

function initShootingStars() {
  const container = document.querySelector("#shootingStars");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!container || motionPreference.matches) return;

  let spawnTimer = null;
  let burstTimer = null;
  const randomBetween = (min, max) => min + Math.random() * (max - min);

  function clearScheduledSpawns() {
    window.clearTimeout(spawnTimer);
    window.clearTimeout(burstTimer);
    spawnTimer = null;
    burstTimer = null;
  }

  function spawnStar() {
    if (document.hidden || motionPreference.matches) return;
    const star = document.createElement("span");
    star.className = "shooting-star";
    star.style.left = `${randomBetween(18, 94)}vw`;
    star.style.top = `${randomBetween(4, 42)}vh`;
    star.style.setProperty("--star-angle", `${randomBetween(142, 156)}deg`);
    star.style.setProperty("--star-length", `${randomBetween(70, 140)}px`);
    star.style.setProperty("--star-distance", `${randomBetween(160, 280)}px`);
    star.style.setProperty("--star-duration", `${randomBetween(0.95, 1.4)}s`);
    star.addEventListener("animationend", () => star.remove(), { once: true });
    container.appendChild(star);
  }

  function scheduleNextSpawn() {
    if (document.hidden || motionPreference.matches) return;
    spawnTimer = window.setTimeout(() => {
      spawnTimer = null;
      spawnStar();
      if (Math.random() < 0.2) {
        burstTimer = window.setTimeout(() => {
          burstTimer = null;
          spawnStar();
        }, 350);
      }
      scheduleNextSpawn();
    }, randomBetween(3200, 6800));
  }

  document.addEventListener("visibilitychange", () => {
    clearScheduledSpawns();
    if (!document.hidden) scheduleNextSpawn();
  });

  const handleMotionPreferenceChange = () => {
    if (motionPreference.matches) {
      clearScheduledSpawns();
      container.replaceChildren();
    } else if (!document.hidden) {
      scheduleNextSpawn();
    }
  };
  if (motionPreference.addEventListener) {
    motionPreference.addEventListener("change", handleMotionPreferenceChange);
  } else {
    motionPreference.addListener(handleMotionPreferenceChange);
  }

  scheduleNextSpawn();
}

initShootingStars();
buildDestinationList();
renderDestination(0);
dom.destinationPlanet.dataset.theme = "earth";
dom.scene.classList.add("exploring","landed");
showCaption("PRE-FLIGHT CHECKS COMPLETE");
const flight = new FlightController();

dom.primaryAction.addEventListener("click", () => {
  if (flight.state !== "exploring") return;
  if (flight.current === destinations.length - 1) flight.returnToEarth();
  else flight.transitionTo(flight.current + 1);
});

dom.returnButton.addEventListener("click", () => {
  if (flight.state === "exploring") flight.returnToEarth();
});
})();
