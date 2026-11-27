# Task Management REST API

## Project Description
This is a simple RESTful API developed using Node.js and Express.js. It allows users to create, view, update and delete tasks.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

## Features
- Create a new task
- View all tasks
- View a task by ID
- Update an existing task
- Delete a task
- Basic input validation
- Error handling
- In-memory data storage

## Installation and Setup

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install dependencies:

   `npm install`

4. Start the server:

   `node server.js`

5. The API will run at:

   `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get task by ID |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

## Sample Request

POST `/tasks`

```json
{
  "title": "Learn Node.js",
  "description": "Practice Express API"
}
```

## Sample Response

```json
{
  "id": 1,
  "title": "Learn Node.js",
  "description": "Practice Express API"
}
```

## Status Codes
- 200 – Success
- 201 – Task created
- 400 – Bad request
- 404 – Task not found
- 500 – Internal server error

## Data Storage
Tasks are stored in a JavaScript array. No database is used. Data is temporary and will be lost when the server restarts.

## Testing
All API endpoints were tested using Postman.