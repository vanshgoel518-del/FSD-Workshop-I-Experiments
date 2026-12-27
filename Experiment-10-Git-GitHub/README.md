# Experiment 10 — Version Control and GitHub Submission

## Overview
Student API is an Express and MongoDB REST application for creating, reading, updating and deleting student records. This experiment documents the project and its Git submission workflow.

## Features
- Student CRUD endpoints with JSON responses.
- Mongoose schema validation and timestamps.
- Environment-based MongoDB connection and port configuration.

## Technology stack
Node.js, Express, MongoDB, Mongoose, dotenv and Git.

## Prerequisites
- Node.js 18 or later with npm
- MongoDB running locally or a MongoDB Atlas connection
- Git and a GitHub account for submission

## Installation
1. Open this folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env`. In PowerShell run `Copy-Item .env.example .env`.
4. Set PORT and MONGODB_URI in .env. The example uses local studentDB.
5. Run `npm start`.

The terminal displays MongoDB connected and API running on port 3000 when the connection succeeds.

## API endpoints

| Method | Endpoint | Purpose | Success status |
| --- | --- | --- | --- |
| POST | /students | Create a student | 201 |
| GET | /students | List students | 200 |
| PUT | /students/:id | Update a student | 200 |
| DELETE | /students/:id | Delete a student | 200 |

## Testing
Keep the server running. Use Postman or a second PowerShell terminal. Run these commands in order in the same terminal.

~~~powershell
$student = Invoke-RestMethod -Uri "http://localhost:3000/students" -Method POST -ContentType "application/json" -Body '{"rollNo":"CSE201","name":"Anaya","age":20,"branch":"CSE"}'
$student
Invoke-RestMethod -Uri "http://localhost:3000/students" -Method GET
Invoke-RestMethod -Uri "http://localhost:3000/students/$($student._id)" -Method PUT -ContentType "application/json" -Body '{"age":21}'
Invoke-RestMethod -Uri "http://localhost:3000/students/$($student._id)" -Method DELETE
~~~

Use the actual _id returned by POST for PUT and DELETE. Change the URL port if you changed PORT.

## Git concepts
- Repository: a project and its recorded history.
- Commit: a saved snapshot of staged changes.
- Branch: a movable name for a line of development.
- Remote: a named connection to another repository, commonly origin.

## GitHub submission
If this folder is part of your workshop repository, open the terminal in the workshop root. Add this experiment and its screenshot, then commit and push to the existing remote.

~~~powershell
git status
git add Experiment-10-Git-GitHub
git commit -m "Experiment 10: Version control and GitHub submission"
git push
~~~

For a standalone submission, create an empty GitHub repository and initialize Git in this project folder only if it is not already a repository. Add the GitHub HTTPS URL as origin, commit the files and push the current branch. Check `git remote -v` before adding a remote. If origin already exists, inspect it first.

The .gitignore excludes node_modules and local environment files. Commit .env.example with placeholder settings. Keep real credentials in .env and out of Git.

## Result
The project is documented and ready for a Git commit. Verify the README, source, package files and .gitignore on GitHub after pushing. Capture the actual GitHub or terminal result as Experiment-10.png in the workshop output folder.
