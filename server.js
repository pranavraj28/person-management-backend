const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');
const personRoutes = require('./routes/personRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/person', personRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Person Management API',
    version: '1.0.0',
    endpoints: {
      'GET /person': 'Get all persons',
      'GET /person/:id': 'Get person by ID',
      'POST /person': 'Create new person',
      'PUT /person/:id': 'Update person by ID',
      'DELETE /person/:id': 'Delete person by ID'
    }
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: err.message
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});

module.exports = app;