# API Documentation

Base URL: `http://localhost:3000`

## 1. Create Task

- Method: POST
- Endpoint: `/tasks`
- Description: Creates a new task.

Request Body:

```json
{
  "title": "Learn Node.js",
  "description": "Practice Express API"
}
```

Success Response: 201 Created

## 2. Get All Tasks

- Method: GET
- Endpoint: `/tasks`
- Description: Returns all tasks.

Success Response: 200 OK

## 3. Get Task By ID

- Method: GET
- Endpoint: `/tasks/:id`
- Description: Returns a task using its ID.

Example: `/tasks/1`

Success Response: 200 OK

Error Response: 404 Not Found

## 4. Update Task

- Method: PUT
- Endpoint: `/tasks/:id`
- Description: Updates an existing task.

Request Body:

```json
{
  "title": "Learn Express.js",
  "description": "Practice CRUD operations"
}
```

Success Response: 200 OK

## 5. Delete Task

- Method: DELETE
- Endpoint: `/tasks/:id`
- Description: Deletes a task using its ID.

Example: `/tasks/1`

Success Response: 200 OK

Error Response: 404 Not Found

## Validation

- Title is required.
- Description is required.
- Invalid or missing task IDs return 404.
- Missing title or description returns 400.

## Error Handling

Unexpected server errors return 500 Internal Server Error.