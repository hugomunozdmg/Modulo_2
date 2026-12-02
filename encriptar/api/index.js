import e from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDb } from "./db.js"
import bcrypt from "bcrypt"


dotenv.config()

const app = e()

app.use(cors())
app.use(e.urlencoded({ extended: false }))
app.use(e.json())
app.use(sayHello)

app.listen(process.env.PORT)

app.locals.db = await connectDb()


function sayHello(req, res, next){
    console.log("hola")
    next()
}

// async function hashPassword(req, res) {
//     let user = await req.app.locals.db.collection("users").findOne({ username: req.body.username })

//     let checkPassword = bcrypt.compareSync(req.body.password, user.password)

// }

app.get("/", (req, res) => {
    res.send({ data: "hello" })
})


app.post("/register", async (req, res) => {
    let password = bcrypt.hashSync(req.body.password, 12)
    let username = req.body.username

    let result = await req.app.locals.db.collection("users").insertOne({ password, username })
    res.send({ data: result })
})


app.post("/login", async (req, res) => {
    let user = await req.app.locals.db.collection("users").findOne({ username: req.body.username })

    let checkPassword = bcrypt.compareSync(req.body.password, user.password)

    let result = { status: false, data: {} }
    if (checkPassword) {
        //......
        result.status = true
    } else {
        result.status = false
    }

    res.send({ data: result })
})

