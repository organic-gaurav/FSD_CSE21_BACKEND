# FSD Workshop Experiments (3rd Sem CSE-21)

Complete, cleanly structured implementations for all 10 Full-Stack Development workshop experiments.

## Experiments Directory

| Exp. No. | Folder | Topic |
| --- | --- | --- |
| 1 | [`exp-01-events-and-event-loop`](./exp-01-events-and-event-loop) | Custom `EventEmitter` (`greet`, `exit`), DOM-like event simulation, and Event Loop visualization |
| 2 | [`exp-02-fs-crud-operations`](./exp-02-fs-crud-operations) | File CRUD operations using the `fs` module |
| 3 | [`exp-03-basic-http-server`](./exp-03-basic-http-server) | Basic `http.createServer()` returning `"Hello World"`, headers, and status code |
| 4 | [`exp-04-graphql-api`](./exp-04-graphql-api) | Basic GraphQL API with `express` and `express-graphql` |
| 5 | [`exp-05-nodejs-http-crud-routes`](./exp-05-nodejs-http-crud-routes) | Pure Node.js HTTP routes for `GET`, `POST`, `PUT`, and `DELETE` |
| 6 | [`exp-06-express-html-fs-server`](./exp-06-express-html-fs-server) | Express server serving separate HTML files (`/`, `/about`, `/contact`) via `fs` |
| 7 | [`exp-07-mongodb-studentdb-setup`](./exp-07-mongodb-studentdb-setup) | MongoDB setup creating `studentDB` database and `students` collection |
| 8 | [`exp-08-mongodb-studentdb-crud`](./exp-08-mongodb-studentdb-crud) | MongoDB CRUD on `studentDB.students` (insert 5, `age > 20`, `$set`, delete 1) |
| 9 | [`exp-09-express-mongodb-rest-api`](./exp-09-express-mongodb-rest-api) | Express + MongoDB REST API (`POST`, `GET`, `PUT`, `DELETE` `/students`) |
| 10 | [`exp-10-express-mongodb-github-project`](./exp-10-express-mongodb-github-project) | Cleanly structured Express + MongoDB project with `README.md` & `.gitignore` ready for GitHub |

## Quick Start
Inside any experiment directory:
```bash
npm install   # only needed for Experiments 4, 6, 7, 8, 9, 10
npm start
```
