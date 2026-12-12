# Personal Portfolio Website

A personal portfolio website developed for the SITE 1101 Individual Project at ADA University.

## About the Project

This website presents my academic background, skills, interests, and projects using HTML5, CSS3, and JavaScript. In addition to the standard portfolio pages, it includes an interactive **Gamified Version** (`space-journey/`) where visitors can explore the portfolio as a six-stage space mission.

## Technologies

- HTML5
- CSS3
- JavaScript
- Git
- GitHub

## Website Pages & Modes

- **Home** (`index.html`) — Personal introduction, profile overview, and navigation to the portfolio and Gamified Version
- **About** (`about.html`) — Academic background, qualifications, and activities
- **Projects** (`projects.html`) — Project showcase with descriptions, visuals, and external links
- **Gamified Version** (`space-journey/index.html`) — Interactive 6-stage space journey (`Earth`, `Education`, `Skills`, `Projects`, `Interests`, `Future`) featuring:
  - Animated rocket and astronaut (boarding, flight, disembarking, and walking states)
  - Dynamic planet theme transitions and background shooting stars
  - `01 / 06` to `06 / 06` mission progress indicator reaching 100% on `Future`
  - External links on project chips and keyboard navigation (`Enter` to begin/continue, `R` on the final stage to return to Earth)
  - A **Normal Version** button in the top-right header to return to the main portfolio (`../index.html`)

## Project Structure

```text
personal-portfolio/
├── index.html
├── about.html
├── projects.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       ├── hour-of-ai.png
│       ├── logic-gates.jpg
│       ├── portfolio.jpg
│       ├── profile.jpg.png
│       └── robotics.jpg
├── space-journey/
│   ├── index.html
│   ├── journey.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── destinations.js
│       ├── dom.js
│       ├── flightController.js
│       ├── main.js
│       └── ui.js
├── AI-CHAT.md
└── README.md

## Author

Created as part of the SITE 1101 course at ADA University.
