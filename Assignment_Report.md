# Assignment Report
## Task Management REST API

### 1. Introduction
The purpose of this project is to develop a simple RESTful API using Node.js and Express.js to manage tasks.

### 2. Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

### 3. Approach
I used Express.js to create different API endpoints for managing tasks. The task data is stored in a JavaScript array instead of a database.

Each task contains:
- ID
- Title
- Description

### 4. Algorithm
1. Initialize the Express application.
2. Create an empty array to store tasks.
3. Generate a unique ID for every new task.
4. Use GET to retrieve tasks.
5. Use POST to add a new task.
6. Use PUT to update an existing task.
7. Use DELETE to remove a task.
8. Validate required fields before creating or updating tasks.
9. Return appropriate HTTP status codes.

### 5. Testing
The API endpoints were tested using Postman.

The following operations were tested:
- Create Task
- Get All Tasks
- Get Task By ID
- Update Task
- Delete Task

### 6. Conclusion
This project helped me understand REST API development, Express.js routing, HTTP methods, request handling and response status codes.