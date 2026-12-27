'use strict';

const http = require('node:http');
const port = Number(process.env.PORT || 3000);

const students = [{ id: 1, name: 'Aarav', age: 20 }];
let nextId = 2;

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

async function readJson(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 100000) throw new Error('Request body too large');
  }
  return JSON.parse(body);
}

function validStudent(data) {
  return data !== null && typeof data === 'object' &&
    typeof data.name === 'string' && data.name.trim().length > 0 &&
    Number.isInteger(data.age) && data.age > 0;
}

const server = http.createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const match = /^\/students\/(\d+)$/.exec(path);

  try {
    if (path === '/students' && req.method === 'GET') {
      return sendJson(res, 200, students);
    }

    if (path === '/students' && req.method === 'POST') {
      const data = await readJson(req);
      if (!validStudent(data)) return sendJson(res, 400, { message: 'Valid name and age are required' });
      const student = { id: nextId++, name: data.name.trim(), age: data.age };
      students.push(student);
      return sendJson(res, 201, student);
    }

    if (match && (req.method === 'PUT' || req.method === 'DELETE')) {
      const index = students.findIndex((student) => student.id === Number(match[1]));
      if (index === -1) return sendJson(res, 404, { message: 'Student not found' });

      if (req.method === 'PUT') {
        const data = await readJson(req);
        if (!validStudent(data)) return sendJson(res, 400, { message: 'Valid name and age are required' });
        students[index] = { id: students[index].id, name: data.name.trim(), age: data.age };
        return sendJson(res, 200, students[index]);
      }

      students.splice(index, 1);
      return sendJson(res, 200, { message: 'Student deleted' });
    }

    return sendJson(res, 404, { message: 'Route not found' });
  } catch (error) {
    return sendJson(res, 400, { message: 'Invalid JSON or request body' });
  }
});

server.listen(port, () => console.log(`Server running at http://localhost:${port}`));
server.on('error', (error) => {
  console.error('Server error:', error.message);
  process.exitCode = 1;
});
