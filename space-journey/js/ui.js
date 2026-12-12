(() => {
const SpaceJourney = window.SpaceJourney = window.SpaceJourney || {};
const { dom, destinations } = SpaceJourney;
let currentDestinationIndex = 0;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char]);
}

function buildDestinationList() {
  dom.destinationList.innerHTML = ["EARTH","EDUCATION","SKILLS","PROJECTS","INTERESTS","FUTURE"]
    .map((name,index) => `<span class="destination-step" data-step="${index}">${name}</span>`).join("");
}

function renderDestination(index) {
  const item = destinations[index];
  const isLast = index === destinations.length - 1;
  dom.eyebrowText.textContent = item.eyebrow;
  dom.storyTitle.innerHTML = item.title;
  dom.storyCopy.textContent = item.copy;
  dom.contentDetails.innerHTML = item.chips.map(chip => {
    if (typeof chip === "string") return `<span class="detail-chip">${escapeHtml(chip)}</span>`;
    return `<a class="detail-chip detail-chip--link" href="${escapeHtml(chip.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(chip.label)}</a>`;
  }).join("");
  renderProgress(index, false);
  requestAnimationFrame(() => alignProgressBar(index));
  dom.returnButton.hidden = index === 0 || isLast;
  dom.primaryAction.innerHTML = isLast
    ? "<span>Return to Earth</span><b>↶</b>"
    : index === 0 ? "<span>Start Journey</span><b>↗</b>" : "<span>Continue Journey</span><b>↗</b>";
  dom.interactionHintKey.textContent = isLast ? "R" : "ENTER";
  dom.interactionHintText.textContent = isLast
    ? "TO RETURN TO EARTH · EXPLORE AT YOUR OWN PACE"
    : index === 0
      ? "TO BEGIN · EXPLORE AT YOUR OWN PACE"
      : "TO CONTINUE · EXPLORE AT YOUR OWN PACE";
}

function renderProgress(index, align = true) {
  const total = destinations.length;
  currentDestinationIndex = index;
  dom.progressLabel.innerHTML = `${String(index + 1).padStart(2,"0")} <i>/</i> ${String(total).padStart(2,"0")}`;
  const steps = Array.from(document.querySelectorAll(".destination-step"));
  steps.forEach(step => {
    const stepIndex = Number(step.dataset.step);
    step.classList.toggle("active", stepIndex === index);
    step.classList.toggle("done", stepIndex < index);
  });

  if (align) requestAnimationFrame(() => alignProgressBar(index));
}

function alignProgressBar(index) {
  const track = dom.progressFill.parentElement;
  const steps = document.querySelectorAll(".destination-step");
  const activeStep = steps[index];
  if (!track || !activeStep) return;
  if (index === steps.length - 1) {
    dom.progressFill.style.width = "100%";
    return;
  }

  const trackRect = track.getBoundingClientRect();
  const stepRect = activeStep.getBoundingClientRect();
  const centerOffset = (stepRect.left + stepRect.width / 2) - trackRect.left;
  const clampedWidth = Math.max(0, Math.min(trackRect.width, centerOffset));
  dom.progressFill.style.width = `${clampedWidth}px`;
}

function setState(state) {
  dom.scene.dataset.state = state;
  dom.scene.className = "scene";
  dom.scene.dataset.state = state;
  dom.scene.classList.add(`state-${state}`);
  if (["walking","boarding","ignition","launching","flying","landing","disembarking","exploring"].includes(state)) dom.scene.classList.add(state);
}

function showCaption(text) {
  dom.flightCaption.textContent = text;
  dom.flightCaption.classList.toggle("visible", Boolean(text));
}

function showToast(text) {
  dom.toast.textContent = text;
  dom.toast.classList.add("visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => dom.toast.classList.remove("visible"), 2600);
}
SpaceJourney.buildDestinationList = buildDestinationList;
SpaceJourney.renderDestination = renderDestination;
SpaceJourney.renderProgress = renderProgress;
SpaceJourney.setState = setState;
SpaceJourney.showCaption = showCaption;
SpaceJourney.showToast = showToast;
window.addEventListener("resize", () => requestAnimationFrame(() => alignProgressBar(currentDestinationIndex)));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => requestAnimationFrame(() => alignProgressBar(currentDestinationIndex)));
}
})();
