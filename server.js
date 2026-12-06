import app from './app.js'

const PORT = 8080

app.listen(PORT, () => {
    console.log(`Sever is up: http://localhost:${PORT}`)
})