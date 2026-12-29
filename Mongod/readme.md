experiments




test> use studentDB
switched to db studentDB
studentDB> db.createCollection("students")
{ ok: 1 }
studentDB> show collections
students
studentDB> show dbs
Mydbs      72.00 KiB
admin      40.00 KiB
config     36.00 KiB
local      40.00 KiB
studentDB   8.00 KiB
test       72.00 KiB
studentDB> db.students.insertOne({
|     name: "Gaurav",
|     rollNo: 101,
|     branch: "CSE",
|     age: 20
| })
{
  acknowledged: true,
  insertedId: ObjectId('6b0021ac74eea415bc32090f')
}
studentDB> show dbs
Mydbs      72.00 KiB
admin      40.00 KiB
config     36.00 KiB
local      40.00 KiB
studentDB  40.00 KiB
test       72.00 KiB
studentDB> db.createCollection("student")
{ ok: 1 }
studentDB> db.students.insertMany([  { rollNo: 2, name: "Diya", age: 21, branch: "IT", marks: 91 },  { rollNo: 3, name: "Kabir", age: 19, branch: "CSE", marks: 74 },  { rollNo: 4, name: "Meera", age: 22, branch: "ECE", marks: 88 } ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b00241f74eea415bc320910'),
    '1': ObjectId('6b00241f74eea415bc320911'),
    '2': ObjectId('6b00241f74eea415bc320912')
  }
}
studentDB> db.insertOne( { rollNo: 5, name: "riya", age: 28, branch: "IT", marks: 81 }))
Uncaught:
SyntaxError: Missing semicolon. (1:76)

> 1 | db.insertOne( { rollNo: 5, name: "riya", age: 28, branch: "IT", marks: 81 }))
    |                                                                             ^
  2 |

studentDB>  db.students.insertOne( { rollNo: 5, name: "riya", age: 28, branch: "IT", marks: 81 })
{
  acknowledged: true,
  insertedId: ObjectId('6b0024bc74eea415bc320913')
}
studentDB> db.students.find()
[
  {
    _id: ObjectId('6b0021ac74eea415bc32090f'),
    name: 'Gaurav',
    rollNo: 101,
    branch: 'CSE',
    age: 20
  },
  {
    _id: ObjectId('6b00241f74eea415bc320910'),
    rollNo: 2,
    name: 'Diya',
    age: 21,
    branch: 'IT',
    marks: 91
  },
  {
    _id: ObjectId('6b00241f74eea415bc320911'),
    rollNo: 3,
    name: 'Kabir',
    age: 19,
    branch: 'CSE',
    marks: 74
  },
  {
    _id: ObjectId('6b00241f74eea415bc320912'),
    rollNo: 4,
    name: 'Meera',
    age: 22,
    branch: 'ECE',
    marks: 88
  },
  {
    _id: ObjectId('6b0024bc74eea415bc320913'),
    rollNo: 5,
    name: 'riya',
    age: 28,
    branch: 'IT',
    marks: 81
  }
]
studentDB> db.students.find({ $and: [ { age: { $gte: 20 } }, { marks: { $gt: 80 } } ] })
[
  {
    _id: ObjectId('6b00241f74eea415bc320910'),
    rollNo: 2,
    name: 'Diya',
    age: 21,
    branch: 'IT',
    marks: 91
  },
  {
    _id: ObjectId('6b00241f74eea415bc320912'),
    rollNo: 4,
    name: 'Meera',
    age: 22,
    branch: 'ECE',
    marks: 88
  },
  {
    _id: ObjectId('6b0024bc74eea415bc320913'),
    rollNo: 5,
    name: 'riya',
    age: 28,
    branch: 'IT',
    marks: 81
  }
]
studentDB> db.students.updateOne(  { rollNo: 1 },  { $set: { marks: 90 } } )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
studentDB> db.students.deleteOne({ rollNo: 4 })
{ acknowledged: true, deletedCount: 1 }
studentDB>