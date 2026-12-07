export let todos = [
    { id: 1, title: 'Задача 1', done: true },
    { id: 2, title: 'Задача 2', done: false, }
]

export function getTodos(req, res) {
    let { done } = req.query

    if (done === undefined) return res.json(todos)

    done = done === "true"
    res.json(todos.filter(todo => todo.done === done))
}

export function getTodoById(req, res) {
    const id = Number(req.params.id)
    const todo = todos.find((todo) => todo.id === id)

    if (!todo) {
        return res.status(404).json({
            error: "Такой задачи не существует(" })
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

    todo.done = done

    res.json(todo)
}

export function deleteTodo(req, res) {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Некорректный id' })

    }

    const todo = todos.find(todo => todo.id === id)

    if(!todo){
        return res.status(404).json({
            error: "Задача не найдена("
        })
    }

    todos = todos.filter(todo => todo.id !== id)

    res.status(204).json(todos)
}