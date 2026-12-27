# Experiment 04 — GraphQL API

## Aim
Build a GraphQL endpoint with Express, define a Student schema and use resolvers to return requested fields.

## Requirements
Node.js 18 or later and npm.

## Run
1. Open this folder in VS Code.
2. Run `npm install`.
3. Run `npm start` or `node server.js`.
4. Open http://localhost:4000/graphql to use GraphiQL.
5. Press Ctrl+C to stop the server.

## Query all students
~~~graphql
query {
  students {
    id
    name
    age
    branch
  }
}
~~~

Expected JSON
~~~json
{
  "data": {
    "students": [
      { "id": "1", "name": "Aarav", "age": 20, "branch": "CSE" },
      { "id": "2", "name": "Diya", "age": 21, "branch": "IT" }
    ]
  }
}
~~~

## Query one student
~~~graphql
query {
  student(id: "1") {
    name
    branch
  }
}
~~~

Expected JSON
~~~json
{
  "data": {
    "student": { "name": "Aarav", "branch": "CSE" }
  }
}
~~~

## Result
GraphQL returns only the fields requested by the client. An unknown student ID returns null.

Capture genuine GraphiQL query results as Experiment-04-All.png and Experiment-04-Single.png in the main repository's output folder.
