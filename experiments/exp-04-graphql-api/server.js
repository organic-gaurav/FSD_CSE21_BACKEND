/**
 * Experiment 4: Basic GraphQL API using express and express-graphql.
 */
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const PORT = process.env.PORT || 3004;

// Define GraphQL schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, course: String!): Student!
  }
`);

// In-memory data store
const studentsData = [
  { id: "1", name: "Aarav Sharma", age: 20, course: "CSE" },
  { id: "2", name: "Diya Verma", age: 21, course: "CSE" },
  { id: "3", name: "Kabir Patel", age: 19, course: "IT" },
];

// Root resolver
const root = {
  hello: () => "Hello from the Express-GraphQL API!",
  students: () => studentsData,
  student: ({ id }) => studentsData.find((s) => s.id === String(id)) || null,
  addStudent: ({ name, age, course }) => {
    const newStudent = {
      id: String(studentsData.length + 1),
      name,
      age,
      course,
    };
    studentsData.push(newStudent);
    return newStudent;
  },
};

const app = express();

app.get("/", (req, res) => {
  res.send(
    '<h2>Experiment 4: GraphQL API</h2><p>Open <a href="/graphql">/graphql</a> for GraphiQL Explorer.</p>'
  );
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`Experiment 4 GraphQL server running at http://localhost:${PORT}/graphql`);
});
