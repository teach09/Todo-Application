const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

(async () => {
    await db.initDB();

    app.get('/hello', (req, res) => {
        res.json({ message: 'Hello from the backend!' });
    });

    app.post('/users', async (req, res) => {
        const { username } = req.body;
        if (!username) return res.status(400).json({ error: 'Username is required' });

        try {
            const user = await db.addUser(username);
            res.status(201).json(user);
        } catch (err) {
            res.status(500).json({ error: 'Failed to create user' });
        }
    });

    app.post('/users/:id/todos', async (req, res) => {
        const { title } = req.body;
        const userId = req.params.id;

        if (!title) return res.status(400).json({ error: 'Title is required' });

        try {
            const todo = await db.addTodo(userId, title);
            res.status(201).json(todo);
        } catch (err) {
            res.status(500).json({ error: 'Failed to add todo' });
        }
    });

    app.get('/users/:id/todos', async (req, res) => {
        try {
            const todos = await db.getTodos(req.params.id);
            res.json(todos);
        } catch (err) {
            res.status(500).json({ error: 'Failed to fetch todos' });
        }
    });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`✅ Server running on port ${PORT}`);
    });
})();
