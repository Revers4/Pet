import { todos } from "../models/model.js"

export function getTodos(req, res) {
    let { done } = req.query
    let visibleTodos = todos

    if (req.user.role !== 'Admin') {
        visibleTodos = todos.filter(todo => todo.userId === req.user.id)
    }

    if (done === undefined) return res.json(visibleTodos)

    done = done === "true"
    res.json(visibleTodos.filter(todo => todo.done === done))
}

export function getTodoById(req, res) {
    const id = Number(req.params.id)
    const todo = todos.find((todo) => todo.id === id)

    if (!todo) {
        return res.status(404).json({
            error: "Такой задачи не существует("
        })
    }

    if (req.user.role !== 'Admin' && todo.userId !== req.user.id) {
        return res.status(403).json({
            error: 'Нет доступа к этой задаче'
        })
    }

    res.json(todo)
}

export function createTodo(req, res) {
    const { title } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            errorCode: 'Invalid task data',
            message: "User must enter valid title"
        })
    }

    const newTodo = {
        id: Date.now(),
        userId: req.user.role === 'Admin'
            ? Number(req.body.userId)
            : req.user.id,
        title: title.trim(),
        done: false
    }

    todos.push(newTodo)
    res.status(201).json(newTodo)
}

export function updateTodo(req, res) {
    const { done } = req.body
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || typeof done !== "boolean") {
        return res.status(400).json({
            errorCode: "Invalid data",
            message: "User must enter valid done status"
        })
    }

    const todo = todos.find((todo) => todo.id === id)

    if (!todo) {
        return res.status(404).json({ error: "Задача не найдена(" })
    }

    if (req.user.role !== 'Admin' && todo.userId !== req.user.id) {
        return res.status(403).json({
            error: 'Нет доступа к этой задаче'
        })
    }

    todo.done = done

    res.json(todo)
}

export function deleteTodo(req, res) {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Некорректный id' })

    }

    const index = todos.findIndex(todo => todo.id === id)

    if (index === -1) {
        return res.status(404).json({
            error: "Задача не найдена("
        })
    }

    const todo = todos.find(todo => todo.id === id)

    if (req.user.role !== 'Admin' && todo.userId !== req.user.id) {
        return res.status(403).json({ error: 'Нет доступа к этой задаче' })
    }

    todos.splice(index, 1)

    res.status(204).json(todos)
}