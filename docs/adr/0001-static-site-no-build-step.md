# Ship as a static site with no build step

The app is one `index.html` plus plain scripts, styles and assets, runnable by opening the file and deployable as-is. We chose this over a framework toolchain so classrooms can use it offline from a school server or USB stick and so anyone can edit a lesson without installing anything. Features are sibling scripts loaded lazily; the only generated files (`sw.js`, AI curriculum JSON, mind-map data) come from small Node scripts run before commit.
