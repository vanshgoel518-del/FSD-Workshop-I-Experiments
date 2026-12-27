# Experiment 05 — CRUD Routes

## Aim
Implement GET, POST, PUT and DELETE routes using the built-in Node.js HTTP module and JSON request bodies.

## Requirements
Node.js 18 or later. No external packages are needed.

## Run
Open this folder in VS Code and run `node server.js` or `npm start`. The server listens at http://localhost:3000. Press Ctrl+C to stop it.

## Test in Postman
1. GET http://localhost:3000/students — returns status 200 and the initial Aarav record.
2. POST http://localhost:3000/students — select Body → raw → JSON and enter `{"name":"Diya","age":21}`. The response is 201 with the new ID.
3. PUT http://localhost:3000/students/2 — use the ID returned by POST and JSON `{"name":"Diya Sharma","age":22}`. The response is 200 with the updated record.
4. DELETE http://localhost:3000/students/2 — use the same ID. The response is 200 with `{"message":"Student deleted"}`.

Invalid JSON or missing/invalid name and age returns 400. Unknown routes or student IDs return 404. Records are in memory and reset when the server restarts.

## Result
The server supports all four CRUD methods and returns JSON with appropriate HTTP status codes.

Capture actual Postman results in the repository output folder as Experiment-05-GET.png, Experiment-05-POST.png, Experiment-05-PUT.png and Experiment-05-DELETE.png.
