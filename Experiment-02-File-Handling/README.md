# Experiment 02 — File Handling

## Aim
Perform create, read, update and delete operations using the asynchronous Node.js fs promises API and handle errors with try/catch.

## Requirements
Node.js 18 or later. No external packages are required.

## Run
1. Open this folder in VS Code.
2. Open the terminal and run `node file-crud.js` or `npm start`.
3. Verify that notes.txt is absent after a successful run.

The program creates notes.txt in this folder, reads it, appends a line, reads it again and deletes it. If notes.txt already exists, creation fails to protect its contents. Rename or move the existing file before running the experiment.

## Expected output
~~~text
File created.
Original content:
FSD Workshop-I
Updated content:
FSD Workshop-I
Learning Node.js file system module.
File deleted.
~~~

## Result
The program demonstrates asynchronous file creation, reading, updating and deletion with error handling.

Capture the actual terminal output as Experiment-02.png in the main repository's output folder.
