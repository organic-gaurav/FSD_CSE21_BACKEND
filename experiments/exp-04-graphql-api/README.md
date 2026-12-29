# Experiment 4: Basic GraphQL API (`express-graphql`)

## Objective
Set up a basic GraphQL API using `express`, `graphql`, and `express-graphql` with GraphiQL enabled.

## How to Run
```bash
npm install
npm start
```
Server runs at `http://localhost:3004/graphql`.

## Sample GraphQL Queries
```graphql
{
  hello
  students {
    id
    name
    age
    course
  }
}
```

```graphql
mutation {
  addStudent(name: "Meera Nair", age: 22, course: "CSE") {
    id
    name
    age
    course
  }
}
```
