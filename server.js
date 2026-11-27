
const express = require('express');

const app = express();
app.use(express.json());

let tasks = [];
let id = 1;

// Get all tasks
app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
});

// Get task by ID
app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json(task);
});

// Create task
app.post('/tasks', (req, res) => {
    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            message: 'Title and description are required'
        });
    }

    const task = {
        id: id++,
        title: title,
        description: description
    };

    tasks.push(task);

    res.status(201).json(task);
});

// Update task
app.put('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            message: 'Title and description are required'
        });
    }

    task.title = title;
    task.description = description;

    res.status(200).json(task);
});

// Delete task
app.delete('/tasks/:id', (req, res) => {
    const index = tasks.findIndex(t => t.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Task not found' });
    }

    tasks.splice(index, 1);

    res.status(200).json({ message: 'Task deleted successfully' });
});

// Error handling
app.use((err, req, res, next) => {
    res.status(500).json({ message: 'Something went wrong' });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
