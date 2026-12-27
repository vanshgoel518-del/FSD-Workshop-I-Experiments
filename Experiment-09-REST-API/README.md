# Experiment 09 — REST API

## Aim
Connect Express to MongoDB with Mongoose and implement student CRUD endpoints.

## Requirements
Node.js 18 or later, npm and a running MongoDB server or an accessible Atlas database.

## Run
1. Open this folder in VS Code.
2. Run `npm install`.
3. Copy .env.example to .env. In PowerShell, run `Copy-Item .env.example .env`.
4. Set MONGODB_URI in .env to your MongoDB connection string. The example uses local studentDB. Change PORT if 3000 is occupied.
5. Run `npm start`.

The terminal should display
~~~text
MongoDB connected
API running on port 3000
~~~

Keep .env private and out of Git. If using Atlas, use the connection string provided for your cluster and allow your current IP in Atlas.

## Test
Keep the server running and use Postman or a second PowerShell terminal.

### PowerShell
~~~powershell
$student = Invoke-RestMethod -Uri "http://localhost:3000/students" -Method POST -ContentType "application/json" -Body '{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}'
$student
Invoke-RestMethod -Uri "http://localhost:3000/students" -Method GET
Invoke-RestMethod -Uri "http://localhost:3000/students/$($student._id)" -Method PUT -ContentType "application/json" -Body '{"age":21}'
Invoke-RestMethod -Uri "http://localhost:3000/students/$($student._id)" -Method DELETE
~~~

Use the same terminal for all commands. If you changed PORT, replace 3000 in the URLs.

### Postman
- POST /students with JSON `{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}` returns 201.
- GET /students returns 200 and an array.
- PUT /students/{id} with JSON `{"age":21}` returns 200 and the updated document.
- DELETE /students/{id} returns 200 and a confirmation.

Replace {id} with the _id returned by POST. Use http://localhost:3000 as the base URL. Select Body → raw → JSON for POST and PUT. Invalid input or ID returns 400. An unknown student returns 404.

## Result
The API stores student documents in MongoDB and supports create, read, update and delete.

Capture genuine server and API results in the main repository's output folder, using names such as Experiment-09-POST.png, Experiment-09-GET.png, Experiment-09-PUT.png and Experiment-09-DELETE.png.
