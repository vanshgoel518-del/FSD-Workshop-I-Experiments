# Experiment 11 — Dockerizing a Node.js and MongoDB Application

## Aim
Build a Docker image for the Express student API and run it in a container connected to MongoDB.

## Requirements
Docker Desktop with Docker Compose, or Docker Engine with the Compose plugin. Docker must be running. Node.js and MongoDB can also be used directly for a local run.

## Files
- Dockerfile builds the Node.js API image.
- .dockerignore excludes local dependencies, Git metadata and environment files from the build context.
- compose.yaml runs the API and a MongoDB container together.
- server.js implements the student REST API and a home route.
- .env.docker.example shows runtime configuration for a separately running MongoDB.

## Option A — Docker Compose
From this folder run

~~~powershell
docker compose up --build -d
docker compose ps
docker compose logs api
~~~

Open http://localhost:3000/ to see `Student API is running`.
Open http://localhost:3000/students to list students.

Stop the containers when finished

~~~powershell
docker compose down
~~~

The named volume retains MongoDB data between runs.

## Option B — Build and run the API image
Use this option if MongoDB is already running on your host computer and reachable from Docker.

~~~powershell
Copy-Item .env.docker.example .env.docker
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 --env-file .env.docker fsd-student-api
~~~

The example uses host.docker.internal for Docker Desktop. On other environments, set MONGODB_URI in .env.docker to a database address reachable from the container. If using Linux Engine with a host database, the run command may also need `--add-host=host.docker.internal:host-gateway`.

In a second terminal run

~~~powershell
docker ps
docker logs student-api
~~~

After testing, press Ctrl+C in the first terminal, then run

~~~powershell
docker stop student-api
docker rm student-api
~~~

If port 3000 is occupied, use a different host port such as `-p 3001:3000` and open http://localhost:3001/.

## Test the API
Use Postman or a second PowerShell terminal. Run these in order

~~~powershell
$student = Invoke-RestMethod -Uri "http://localhost:3000/students" -Method POST -ContentType "application/json" -Body '{"rollNo":"CSE301","name":"Anaya","age":20,"branch":"CSE"}'
$student
Invoke-RestMethod -Uri "http://localhost:3000/students" -Method GET
Invoke-RestMethod -Uri "http://localhost:3000/students/$($student._id)" -Method PUT -ContentType "application/json" -Body '{"age":21}'
Invoke-RestMethod -Uri "http://localhost:3000/students/$($student._id)" -Method DELETE
~~~

## Expected result
The image is tagged fsd-student-api. The API container starts after MongoDB is available and logs MongoDB connected and API running on port 3000. Container IDs and build output vary.

## Concepts
An image is the packaged application. A container is a running instance of an image. A Dockerfile defines the image build. Port mapping connects a host port to a container port.

## Submission
Capture genuine build output, container status, logs and browser response as Experiment-11 screenshots in your workshop output folder. Keep real environment files and database credentials out of Git.
