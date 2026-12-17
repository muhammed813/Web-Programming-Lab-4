# Assignment 4 - Task Dashboard

Student: Muhammed Avni Talay
Student ID: 240408022

## File Organization

- index.html: basic page structure with the heading, load button, status message and task list container
- styles.css: simple layout styling and line-through style for completed tasks
- taskManager.js: Task and TaskManager classes with immutable array updates
- api.js: fetchTasks function that simulates a server request with setTimeout and a Promise
- main.js: connects the button click, JSON conversion, DOM rendering and event listeners
- README.md: short notes about the files and challenges

## How to Run

Open the folder in VS Code and start index.html with Live Server. Opening index.html directly by double clicking can block ES module imports in the browser.

## Challenges Faced

- At first ES module imports did not work when opening index.html directly, so I ran it with Live Server.
- Keeping TaskManager methods immutable required returning new arrays with spread, filter and map instead of changing the old array, and making toggle() return a new Task object.
- Passing the fetched array through JSON.stringify and JSON.parse before turning the items back into Task objects.
- Re-rendering the list cleanly after Toggle or Delete clicks so the buttons stay connected with event listeners.