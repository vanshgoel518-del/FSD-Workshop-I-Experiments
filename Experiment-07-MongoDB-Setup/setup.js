// Run with mongosh --file setup.js
const studentDB = db.getSiblingDB('studentDB');

print('Database: ' + studentDB.getName());

if (!studentDB.getCollectionNames().includes('students')) {
  printjson(studentDB.createCollection('students'));
} else {
  print('Collection students already exists.');
}

const existing = studentDB.students.findOne({ rollNo: 'CSE001' });
if (!existing) {
  printjson(studentDB.students.insertOne({
    rollNo: 'CSE001',
    name: 'Aarav Sharma',
    age: 20,
    branch: 'CSE'
  }));
} else {
  print('Sample student already exists.');
}

print('Collections:');
printjson(studentDB.getCollectionNames());
print('Student documents:');
printjson(studentDB.students.find().toArray());
