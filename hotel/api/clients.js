import { Router } from "express"

const app = Router()



app.post("/register", async (req, res) => {
    let client = {
        name: req.body.name,
        surname: req.body.surname,
        dni: req.body.dni
    }

    let foundClient = await req.app.locals.db.collection("clients").findOne({ dni: req.body.dni })
    let result = { data: "client already exist" }
    if (!foundClient) {
        result = await req.app.locals.db.collection("clients").insertOne(client)
    }

    res.send({ data: result })
})

app.post("/edit", async (req, res) => {
    let client = {
        name: req.body.name,
        surname: req.body.surname,
        dni: req.body.dni
    }

    let foundClient = await req.app.locals.db.collection("clients").findOne({ dni: client.dni })

    let result = { data: "client wasnt found" }

    if (foundClient) {
        result = await req.app.locals.db.collection("clients").updateOne({ dni: client.dni }, { $set: client })
    }

    res.send({ data: result })
})







export default app