import { MongoClient } from "mongodb"

export default async function connectDb() {
    const client = await MongoClient.connect(process.env.URI)
    return client.db("restaurant")
}

