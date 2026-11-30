const API_URL = "http://localhost:3000"

export async function doGet(url) {
    const result = await fetch(API_URL + url)
    return await result.json()
}

export async function doMethod(url, method, body) {
    const result = await fetch(API_URL + url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })
    return await result.json()
}
