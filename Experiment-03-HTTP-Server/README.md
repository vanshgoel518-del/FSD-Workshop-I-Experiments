# Experiment 03 — HTTP Server

## Aim
Create a basic HTTP server using Node.js http.createServer() and return a response body, status code and headers.

## Requirements
Node.js 18 or later. No external packages are required.

## Run
1. Open this folder in VS Code.
2. Run `node server.js` or `npm start`.
3. Open http://localhost:3000 in a browser or Postman.
4. Inspect the response headers in Postman or the browser's Network tab.
5. Press Ctrl+C to stop the server.

## Expected output
Terminal
~~~text
Server running at http://localhost:3000
~~~

HTTP response
~~~text
Status: 200 OK
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I

Hello World
~~~

If port 3000 is occupied, set the PORT environment variable to an available port before starting.

## Result
The server responds to HTTP requests with Hello World, status 200 and the specified headers.

Capture the actual terminal and browser or Postman response as Experiment-03.png in the main repository's output folder.
