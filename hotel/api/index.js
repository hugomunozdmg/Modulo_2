import e from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDb } from "./db.js"
import clients from "./clients.js"
import rooms from "./rooms.js"

dotenv.config()

const app = e()

app.use(cors())
app.use(e.urlencoded({ extended: false }))
app.use(e.json())

app.use("/clients", clients)
app.use("/rooms", rooms)

app.listen(process.env.PORT)

app.locals.db = await connectDb()


app.get("/", (req, res) => {
    res.send({ data: "hello" })
})
