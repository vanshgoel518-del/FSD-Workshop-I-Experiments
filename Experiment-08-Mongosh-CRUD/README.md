# Experiment 08 — Mongosh CRUD

## Aim
Insert five student documents, find students older than 20, update Diya's age with $set and delete one sample student.

## Requirements
MongoDB Community Server running locally and mongosh, or access to MongoDB Atlas through mongosh.

## Run locally
1. Start MongoDB locally.
2. Open this folder in the VS Code terminal.
3. Run `mongosh --file crud.js`.

For Atlas, use the shell connection string supplied by Atlas and add `--file crud.js`. Enter credentials when prompted and keep them out of source files.

## Expected result
- insertMany() acknowledges five inserted documents with generated IDs.
- The age > 20 query returns Diya, Kabir and Rohan before the update.
- updateOne() matches and modifies Diya's age from 21 to 22.
- deleteOne() removes Meera and reports deletedCount: 1.
- Four documents from this run remain.

Experiment 07 or other existing records remain in studentDB.students. The final count above applies to this experiment's inserted records. The script refuses to run if its roll numbers already exist. To repeat it, change the prefix in crud.js to an unused value such as CSE2.

## Result
The script demonstrates insertMany(), find(), updateOne() and deleteOne() using the students collection.

Capture genuine shell output as Experiment-08.png in the main repository's output folder.
