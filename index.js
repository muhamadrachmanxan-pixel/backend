const express = require('express');
const app = express();

const taskRoutes = require('./routes/tasks');

app.use(express.json());

// ✅ Middleware Logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// route utama
app.use('/tasks', taskRoutes);

app.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
});