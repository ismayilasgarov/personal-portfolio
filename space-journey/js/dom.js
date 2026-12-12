(() => {
  const SpaceJourney = window.SpaceJourney = window.SpaceJourney || {};

  SpaceJourney.dom = {
  scene: document.querySelector("#scene"),
  destinationPlanet: document.querySelector("#destinationPlanet"),
  astronaut: document.querySelector("#astronaut"),
  storyPanel: document.querySelector("#storyPanel"),
  eyebrowText: document.querySelector("#eyebrowText"),
  storyTitle: document.querySelector("#storyTitle"),
  storyCopy: document.querySelector("#storyCopy"),
  contentDetails: document.querySelector("#contentDetails"),
  primaryAction: document.querySelector("#primaryAction"),
  returnButton: document.querySelector("#returnButton"),
  interactionHintKey: document.querySelector("#interactionHintKey"),
  interactionHintText: document.querySelector("#interactionHintText"),
  flightCaption: document.querySelector("#flightCaption"),
  toast: document.querySelector("#toast"),
  progressLabel: document.querySelector("#progressLabel"),
  progressFill: document.querySelector("#progressFill"),
  destinationList: document.querySelector("#destinationList")
  };
})();
