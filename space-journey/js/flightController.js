(() => {
const SpaceJourney = window.SpaceJourney = window.SpaceJourney || {};
const { dom, destinations, renderDestination, setState, showCaption, showToast } = SpaceJourney;
const WALKING_DURATION = 1500;
const BOARDING_DURATION = 1300;
const DISEMBARK_DURATION = WALKING_DURATION + BOARDING_DURATION;

class FlightController {
  constructor() {
    this.current = 0;
    this.state = "exploring";
    this.timers = [];
    window.addEventListener("keydown", event => this.handleKeydown(event));
  }
  clearTimers() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }
  later(fn, ms) {
    const timer = setTimeout(() => { this.timers = this.timers.filter(item => item !== timer); fn(); }, ms);
    this.timers.push(timer);
  }
  handleKeydown(event) {
    const target = event.target;
    const isElement = target instanceof Element;
    const isControl = isElement && target.matches("input, textarea, button");
    if ((event.key === "Enter" || event.key === " ") && !isControl && this.state === "exploring") {
      event.preventDefault();
      dom.primaryAction.click();
    }

    const isInput = isElement && (target.matches("input, textarea, select") || target.isContentEditable);
    const hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
    if (event.key.toLowerCase() === "r" && !isInput && !hasModifier && this.state === "exploring") {
      if (this.current === 0) {
        showToast("YOUR JOURNEY IS READY.");
      } else {
        if (this.current !== destinations.length - 1) showToast("RETURNING TO EARTH.");
        this.returnToEarth();
      }
    }

    if (event.key === "Escape" && this.state !== "exploring") this.resetToCurrent();
  }
  resetToCurrent() {
    this.clearTimers();
    dom.scene.className = "scene";
    dom.scene.dataset.state = "exploring";
    dom.scene.classList.add("exploring","landed");
    this.state = "exploring";
    dom.destinationPlanet.classList.remove("visible","planet-approach");
    dom.destinationPlanet.classList.add("planet-hidden");
    dom.destinationPlanet.dataset.theme = destinations[this.current].theme;
    renderDestination(this.current);
    if (this.current > 0) {
      requestAnimationFrame(() => {
        if (this.state !== "exploring") return;
        dom.destinationPlanet.classList.remove("planet-hidden");
        dom.destinationPlanet.classList.add("planet-approach","visible");
      });
    }
    showCaption(destinations[this.current].caption);
  }
  destinationName(index) {
    return ["EARTH","EDUCATION","SKILLS","PROJECTS","INTERESTS","FUTURE GOALS"][index];
  }
  transitionTo(index) {
    if (index < 0 || index >= destinations.length) return;
    this.clearTimers();
    dom.scene.className = "scene";
    this.current = index;
    dom.destinationPlanet.classList.remove("visible","planet-approach");
    dom.destinationPlanet.classList.add("planet-hidden");

    setState("walking"); this.state="walking"; showCaption("ASTRONAUT APPROACHING LAUNCH VEHICLE");
    this.later(() => { setState("boarding"); this.state="boarding"; dom.scene.classList.add("boarded"); showCaption("ASTRONAUT SECURED INSIDE THE CABIN"); },WALKING_DURATION);
    this.later(() => { setState("ignition"); this.state="ignition"; dom.scene.classList.add("ignition"); showCaption("ENGINE IGNITION — ALL SYSTEMS GO"); },WALKING_DURATION + BOARDING_DURATION);
    this.later(() => { setState("launching"); this.state="launching"; dom.scene.classList.add("launched","in-flight"); showCaption("LIFTOFF — CREW ON BOARD"); },4000);
    this.later(() => { setState("flying"); this.state="flying"; dom.destinationPlanet.dataset.theme=destinations[index].theme; dom.destinationPlanet.classList.add("planet-hidden"); showCaption(`IN TRANSIT TO ${this.destinationName(index).toUpperCase()}`); },5300);
    this.later(() => {
      if (index === 0) {
        dom.destinationPlanet.classList.remove("visible","planet-approach");
        dom.destinationPlanet.classList.add("planet-hidden");
      } else {
        dom.destinationPlanet.classList.remove("planet-hidden");
        dom.destinationPlanet.classList.add("planet-approach","visible");
      }
      showCaption(`${this.destinationName(index).toUpperCase()} IN VISUAL RANGE`);
    },7600);
    this.later(() => { setState("landing"); this.state="landing"; showCaption("DESCENDING TO SURFACE — TOUCHDOWN"); },9400);
    this.later(() => { setState("disembarking"); this.state="disembarking"; dom.scene.classList.add("landed"); showCaption("TOUCHDOWN COMPLETE — ASTRONAUT DISEMBARKING"); },11150);
    this.later(() => { setState("exploring"); this.state="exploring"; dom.scene.classList.add("exploring","landed"); renderDestination(index); showCaption(destinations[index].caption); },11150 + DISEMBARK_DURATION);
  }
  returnToEarth() {
    this.clearTimers();
    dom.scene.className = "scene";
    this.current = 0;
    dom.destinationPlanet.classList.remove("visible","planet-approach");
    dom.destinationPlanet.classList.add("planet-hidden");
    setState("walking"); this.state="walking"; showCaption("ASTRONAUT RETURNING TO LAUNCH VEHICLE");
    this.later(() => { setState("boarding"); this.state="boarding"; dom.scene.classList.add("boarded"); showCaption("ASTRONAUT SECURED IN CABIN"); },WALKING_DURATION);
    this.later(() => { setState("ignition"); this.state="ignition"; dom.scene.classList.add("ignition"); showCaption("ENGINE IGNITION — PREPARING FOR RETURN"); },WALKING_DURATION + BOARDING_DURATION);
    this.later(() => { setState("launching"); this.state="launching"; dom.scene.classList.add("launched","in-flight"); showCaption("LIFTOFF — RETURNING TO EARTH"); },3700);
    this.later(() => { setState("flying"); this.state="flying"; dom.destinationPlanet.dataset.theme=destinations[0].theme; dom.destinationPlanet.classList.add("planet-hidden"); showCaption("IN TRANSIT TO EARTH"); },4800);
    this.later(() => { setState("landing"); this.state="landing"; dom.destinationPlanet.classList.add("planet-hidden"); dom.destinationPlanet.classList.remove("visible","planet-approach"); showCaption("DESCENDING TO SURFACE — TOUCHDOWN"); },6600);
    this.later(() => { dom.scene.classList.add("landed"); showCaption("TOUCHDOWN ON EARTH"); },8000);
    this.later(() => { setState("disembarking"); this.state="disembarking"; dom.scene.classList.add("landed"); showCaption("ASTRONAUT DISEMBARKING"); },8700);
    this.later(() => { setState("exploring"); this.state="exploring"; dom.scene.classList.add("exploring","landed"); renderDestination(0); showCaption("BACK AT THE ORIGIN"); },8700 + DISEMBARK_DURATION);
  }
}
SpaceJourney.FlightController = FlightController;
})();
