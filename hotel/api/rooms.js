import { Router } from "express";

const router = Router()


router.post("/check-in", async (req, res) => {
    let dni = req.body.dni
    let roomNumber = req.body.roomNumber
    let checkinDate = req.body.checkinDate
    let checkoutDate = req.body.checkoutDate

    let foundClient = await req.app.locals.db.collection("clients").findOne({ dni: dni })

    let foundRoom = await req.app.locals.db.collection("rooms").findOne({ roomNumber: roomNumber })

    let result = { message: "", data: {} }

    if (!foundClient) {
        result.message = "El cliente no esta registrado"
    }

    if (foundClient && foundRoom.status == "ocupada") {
        result.message = "La habitacion no esta disponible"
    }


    if (foundClient && foundRoom.status == "disponible") {
        result.message = "reserva confirmada"

        await req.app.locals.db.collection("rooms").updateOne({ roomNumber: roomNumber }, { $set: { status: "ocupada" } })

        result.data = await req.app.locals.db.collection("reserves").insertOne({ dni, roomNumber, checkinDate, checkoutDate })
    }

    res.send(result)
})


router.put("/check-out", async (req, res) => {

    let dni = req.body.dni
    let roomNumber = req.body.roomNumber

    let foundClient = await req.app.locals.db.collection("clients").findOne({ dni: dni })

    if (foundClient) {
        await req.app.locals.db.collection("rooms").updateOne({ roomNumber: roomNumber }, { $set: { status: "disponible" } })

        await req.app.locals.db.collection("reserves").updateOne({ dni: dni }, { $set: { checkoutDate: new Date() } })
    }
    res.send({ message: "checkout hecho" })
})


export default router