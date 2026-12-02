async function sendData() {
    let dni = document.getElementById("dni").value
    let name = document.getElementById("name").value
    let surname = document.getElementById("surname").value

    let result = await fetch("http://localhost:3000/clients/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            dni, name, surname
        })
    })

    return await result.json()
}

document.getElementById("btn-send").addEventListener("click", async ()=>{
    console.log(await sendData())
})