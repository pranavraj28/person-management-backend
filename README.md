# Person Management Backend API

## Description
RESTful Web Service built using Node.js and MongoDB to manage a list of people.
Supports CRUD operations as per assignment specification.

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## API Endpoints

GET /person  
Fetch all persons

POST /person  
Create a new person

PUT /person/:id  
Update person by ID

DELETE /person/:id  
Delete person by ID

## Person Fields
- Name
- Age
- Gender
- Mobile Number

## How to Run
1. npm install
2. Configure MongoDB connection
3. node server.js
4. Server runs on http://localhost:3000
