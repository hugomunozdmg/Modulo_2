import e from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDb } from "./db.js"
import pokemon from "./pokemon.js"

dotenv.config()

const app = e()

app.use(cors())
app.use(e.urlencoded({ extended: false }))
app.use(e.json())

app.listen(process.env.PORT)
app.locals.db = await connectDb()

app.use("/pokemon", pokemon)






app.get("/", (req, res) => {
    return res.send({ data: "hello" })
})

app.get("/users", (req, res) => {
    return res.send({ data: ["jose", "felipe"] })
})

