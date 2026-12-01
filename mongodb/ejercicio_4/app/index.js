import { doGet, doMethod } from "./services/api_service.js";

let menusList = await doGet("/api/menus")
displayMenus(menusList)



getHTML("add-menu-btn").addEventListener("click", async () => {
    const fakeMenu = {
        number: 0,
        firstCourse: "",
        secondCourse: "",
        dessert: "",
        price: 0
    }
    await displayForm(fakeMenu)
})


async function addMenu() {
    let newMenu = {
        number: parseInt(getHTML("number-input").value),
        firstCourse: getHTML("first-input").value,
        secondCourse: getHTML("second-input").value,
        dessert: getHTML("dessert-input").value,
        price: parseFloat(getHTML("price-input").value)
    }

    const result = await doMethod("/api/add-menu", "POST", newMenu)

    if (result.acknowledged) {
        menusList.push(newMenu)
        displayMenus(menusList)
    } else {
        
    }
}


async function editMenu(number) {
    let editedMenu = {
        number: number,
        firstCourse: getHTML("first-input").value,
        secondCourse: getHTML("second-input").value,
        dessert: getHTML("dessert-input").value,
        price: parseFloat(getHTML("price-input").value)
    }

    const result = await doMethod("/api/edit-menu", "PUT", editedMenu)
    if (result.modifiedCount == 1) {
        getHTML("form").innerHTML = "<p>Menu actualizado</p>"

        setTimeout(() => {
            menusList.forEach((menu, index) => {
                if (menu.number == editedMenu.number) {
                    menusList[index] = editedMenu
                }
            })
            displayMenus(menusList)
        }, 1500)
    }

}

async function fetchHtml(file) {
    let result = await fetch(file)
    return await result.text()
}

function getHTML(id) {
    return document.getElementById(id)
}

async function displayForm(menu) {
    getHTML("menu-0").innerHTML = ""
    displayMenus(menusList)
    let form = await fetchHtml("./menu_form.html")
    getHTML(`menu-${menu.number}`).innerHTML = form
    getHTML("number-title").innerText = `Menú ${menu.number}`
    getHTML(`first-input`).value = menu.firstCourse
    getHTML(`second-input`).value = menu.secondCourse
    getHTML(`dessert-input`).value = menu.dessert
    getHTML(`price-input`).value = menu.price

    if (menu.number == 0) {
        getHTML("number-container").innerHTML = `
            <label for="">Numero:</label>
            <input id="number-input" type="text">
        `
        getHTML("accept-btn").addEventListener("click", async () => {
            await addMenu()
        })
    } else {
        getHTML("accept-btn").addEventListener("click", async () => {
            await editMenu(menu.number)
        })
    }
}

function displayMenus(menusList) {
    getHTML("content").innerHTML = ""
    menusList.forEach(menu => {
        getHTML("content").innerHTML += `
        <div class="menu" id="menu-${menu.number}">
            <div>
                <h2>Menú ${menu.number}</h2>
                <p>${menu.firstCourse}</p>
                <p>${menu.secondCourse}</p>
                <p>${menu.dessert}</p>
                <p>${menu.price} €</p>
            </div>
            <button id="edit-menu-${menu.number}-btn">Editar menú</button>
            <button id="delete-menu-${menu.number}-btn">Borrar menú</button>
        </div>
        `
    });

    menusList.forEach(menu => {
        getHTML(`edit-menu-${menu.number}-btn`).addEventListener("click", () => {
            displayForm(menu)
        })
        getHTML(`delete-menu-${menu.number}-btn`).addEventListener("click", async () => {
            await deleteMenu(menu.number)
        })
    })
}

async function deleteMenu(number) {
    await doMethod("/api/delete-menu", "DELETE", { number: number })
    menusList.forEach((menu, index) => {
        if (menu.number == number) {
            menusList.splice(index, 1)
        }
    })
    displayMenus(menusList)
}



