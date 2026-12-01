import e from "express"
import cors from "cors"
import connectDb from "./db.js"
import dotenv from "dotenv"

dotenv.config()

const app = e()

app.use(cors())
app.use(e.urlencoded({ extended: false }))
app.use(e.json())


let db = await connectDb()

app.listen(process.env.PORT)


app.get("/api/menus", async (req, res) => {
    let menus = await db.collection("menus").find().toArray()
    res.send(menus)
})


app.post("/api/add-menu", async (req, res) => {
    let newMenu = req.body

    let existMenu = await db.collection("menus").findOne({ number: newMenu.number })
    let response = { acknowledged: false }
    if (!existMenu) {
        response = await db.collection("menus").insertOne(newMenu)
    }


    res.send(response)
})


app.put("/api/edit-menu", async (req, res) => {
    let editedMenu = req.body
    let response = await db.collection("menus").updateOne({ number: editedMenu.number }, { $set: editedMenu })
    res.send(response)
})


app.delete("/api/delete-menu", async (req, res) => {
    let selectedMenu = req.body
    let response = await db.collection("menus").deleteOne({ number: selectedMenu.number })
    res.send(response)
})

