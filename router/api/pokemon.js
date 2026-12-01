import e from "express"

const router = e.Router()

router.get("/data", async (req, res) => {
    let response = await req.app.locals.db.collection("samples_pokemon").find().limit(3).toArray()
    res.send({ data: response })
})


export default router