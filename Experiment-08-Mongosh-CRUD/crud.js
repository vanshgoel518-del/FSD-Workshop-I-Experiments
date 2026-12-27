// Run in mongosh with: mongosh --file crud.js
const studentDB = db.getSiblingDB('studentDB');

// Change CSE1 to an unused prefix such as CSE2 before running again.
const prefix = 'CSE1';
const records = [
  { rollNo: prefix + '01', name: 'Aisha', age: 19, branch: 'CSE' },
  { rollNo: prefix + '02', name: 'Diya', age: 21, branch: 'CSE' },
  { rollNo: prefix + '03', name: 'Kabir', age: 22, branch: 'IT' },
  { rollNo: prefix + '04', name: 'Meera', age: 20, branch: 'ECE' },
  { rollNo: prefix + '05', name: 'Rohan', age: 23, branch: 'IT' }
];

const rollNumbers = records.map((student) => student.rollNo);
if (studentDB.students.findOne({ rollNo: { $in: rollNumbers } })) {
  throw new Error('These roll numbers already exist. Change the prefix in crud.js before running again.');
}

print('After insertMany():');
printjson(studentDB.students.insertMany(records));

const insertedIds = [];
for (const rollNo of rollNumbers) {
  const student = studentDB.students.findOne({ rollNo });
  insertedIds.push(student._id);
}
const thisRun = { _id: { $in: insertedIds } };

print('All student records:');
printjson(studentDB.students.find().toArray());

print('Students older than 20 from this experiment:');
printjson(studentDB.students.find({ ...thisRun, age: { $gt: 20 } }).toArray());

print('After updateOne():');
printjson(studentDB.students.updateOne(
  { _id: insertedIds[1], rollNo: records[1].rollNo },
  { $set: { age: 22 } }
));
print('Updated document:');
printjson(studentDB.students.findOne({ _id: insertedIds[1] }));

print('After deleteOne():');
printjson(studentDB.students.deleteOne({ _id: insertedIds[3], rollNo: records[3].rollNo }));

print('Remaining documents from this experiment:');
printjson(studentDB.students.find(thisRun).toArray());

