import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
const port = Number(process.env.PORT || 3000);
const uri = process.env.MONGODB_URI;

app.use(express.json());

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1, validate: Number.isInteger },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
const fields = ['rollNo', 'name', 'age', 'branch'];

function studentData(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const data = {};
  for (const field of fields) {
    if (Object.hasOwn(body, field)) data[field] = body[field];
  }
  if (Object.keys(data).length === 0) return null;
  return data;
}

app.get('/', (req, res) => res.type('text').send('Student API is running'));

app.param('id', (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: 'Invalid student ID' });
  }
  next();
});

app.post('/students', async (req, res, next) => {
  try {
    const data = studentData(req.body);
    if (!data) return res.status(400).json({ message: 'Student data is required' });
    const student = await Student.create(data);
    res.status(201).json(student);
  } catch (error) { next(error); }
});

app.get('/students', async (req, res, next) => {
  try {
    res.status(200).json(await Student.find());
  } catch (error) { next(error); }
});

app.put('/students/:id', async (req, res, next) => {
  try {
    const data = studentData(req.body);
    if (!data) return res.status(400).json({ message: 'Student data is required' });
    const student = await Student.findByIdAndUpdate(req.params.id, { $set: data }, {
      new: true,
      runValidators: true
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(student);
  } catch (error) { next(error); }
});

app.delete('/students/:id', async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json({ message: 'Student deleted' });
  } catch (error) { next(error); }
});

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed' || error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: error.message });
  }
  console.error('API error:', error.message);
  res.status(500).json({ message: 'Internal server error' });
});

async function start() {
  if (!uri) {
    console.error('Set MONGODB_URI in your .env file.');
    process.exitCode = 1;
    return;
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log('MongoDB connected');
    const server = app.listen(port, () => console.log(`API running on port ${port}`));
    server.on('error', async (error) => {
      console.error('Server error:', error.message);
      await mongoose.disconnect();
      process.exitCode = 1;
    });
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exitCode = 1;
  }
}

start();
