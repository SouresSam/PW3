const express = require("express")

const app = express()

app.get("/", (request, response) => {
    response.send("VAI JAPA!!!")
})

app.get("/users", (req, res) => {
    res.send([
        {
            "id" : 1,
            "name" : "joao",
            "idade" : 25
        },
        {
            "id" : 2,
            "name" : "paulo",
            "idade" : 25
        }
    ])
})

module.exports = app