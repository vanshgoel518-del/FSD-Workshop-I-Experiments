# Experiment 07 — MongoDB Setup

## Aim
Create the studentDB database and students collection, insert a sample document and retrieve it using mongosh.

## Requirements
MongoDB Community Server running locally and mongosh, or an accessible MongoDB Atlas database with mongosh.

## Run locally
1. Start your local MongoDB server.
2. Open this folder in VS Code.
3. Run `mongosh --file setup.js` in the terminal.

## Run with Atlas
1. Create an Atlas project and available cluster, then configure a database user and allow your current public IP in the project's network access settings.
2. Copy the shell connection string from Connect → Shell.
3. Run mongosh with that connection string and `--file setup.js`. Enter your password when prompted. Keep credentials out of source files and screenshots.

## Verify interactively
Connect with mongosh, then run
~~~javascript
use studentDB
show dbs
show collections
db.students.find().toArray()
~~~

## Expected output
The script prints studentDB, a collection creation result on the first run, an acknowledged insert with a generated ObjectId, the collection names and the student document. The ObjectId varies. Re-running the script skips insertion if rollNo CSE001 already exists.

MongoDB persists the database after a document is inserted. Atlas database listings depend on the user's permissions.

## Result
The students collection contains a sample student document in studentDB.

Capture genuine shell output as Experiment-07.png in the main repository's output folder.
