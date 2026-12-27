# Experiment 06 — Express HTML Pages

## Aim
Serve separate HTML files at /, /about and /contact using Express and asynchronous readFile().

## Requirements
Node.js 18 or later and npm.

## Run
1. Open this folder in VS Code.
2. Run `npm install`.
3. Run `npm start` or `node server.js`.
4. Open the URLs below in your browser.
5. Press Ctrl+C to stop the server.

## Expected output
Terminal shows `Open http://localhost:3000`.

- http://localhost:3000/ displays Home Page.
- http://localhost:3000/about displays About Page.
- http://localhost:3000/contact displays Contact Page.
- http://localhost:3000/services displays Page not found with status 404.

If port 3000 is occupied, set PORT to an available port before starting.

## Result
Express serves the HTML files using the promise-based fs module. Missing routes return 404 and file read errors return 500.

Capture genuine browser screenshots as Experiment-06-Home.png, Experiment-06-About.png and Experiment-06-Contact.png in the main repository's output folder.
