let userForm = document.querySelector("#userAdd")
let nameInput = document.querySelector("#usernameInput")
let telInput = document.querySelector("#telephoneInput")
let userList = document.querySelector(".customers-list")
let userHeader = document.querySelector("#userHeader")
let clientId = document.querySelector("#clientId")
let orderList = document.querySelector(".orders-list")
let foodForm = document.querySelector("#foodsForm")
let select = document.querySelector("#foodsSelect")
let countInput = document.querySelector("#foodsCount")

let user = null
let allFoods = []

// Rasm manzilini to'g'rilab beruvchi yordamchi funksiya
function getFoodImgUrl(img) {
    if (!img) return ""
    if (img.startsWith("http")) return img
    return "https://look-1-hm89.onrender.com" + (img.startsWith("/") ? img : "/" + img)
}

async function renderUsers() {
    let res = await axios.get("https://look-1-hm89.onrender.com/users")
    let users = res.data.data
    userList.innerHTML = ""

    for (const u of users) {
        userList.innerHTML += `
            <li class="customer-item">
                <span class="customer-name">${u.username}</span>
                <a class="customer-phone" href="tel:${u.telephone}">${u.telephone}</a>
            </li>
        `
    }

    let items = document.querySelectorAll(".customer-item")
    items.forEach((item, i) => {
        item.onclick = () => {
            user = users[i]
            userHeader.textContent = user.username
            clientId.textContent = user.userId
            renderOrders()
        }
    })
}

userForm.onsubmit = async (e) => {
    e.preventDefault()

    await axios.post("https://look-1-hm89.onrender.com/users", {
        username: nameInput.value.trim(),
        telephone: telInput.value.trim()
    })

    userForm.reset()
    renderUsers()
}

async function renderFoods() {
    let res = await axios.get("https://look-1-hm89.onrender.com/foods")
    allFoods = res.data.data
    select.innerHTML = ""

    for (const f of allFoods) {
        select.innerHTML += `<option value="${f.foodId}">${f.food_name}</option>`
    }
}

foodForm.onsubmit = async (e) => {
    e.preventDefault()
    if (!user) return alert("Avval mijozni tanlang!")

    let foodId = Number(select.value)
    let count = Number(countInput.value)

    await axios.post("https://look-1-hm89.onrender.com/orders", {
        userId: user.userId,
        foodId: foodId,
        count: count
    })

    let food = allFoods.find(f => Number(f.foodId) === foodId)
    if (food) {
        orderList.innerHTML += `
            <li class="order-item">
                <img src="${getFoodImgUrl(food.food_img)}" alt="${food.food_name}">
                <div>
                    <span class="order-name">${food.food_name}</span>
                    <span class="order-count">${count}</span>
                </div>
            </li>
        `
    }

    foodForm.reset()
}

async function renderOrders() {
    let res = await axios.get("https://look-1-hm89.onrender.com/orders/" + user.userId)
    orderList.innerHTML = ""

    for (const o of res.data.data) {
        let food = o.foods[0]
        if (!food) continue

        orderList.innerHTML += `
            <li class="order-item">
                <img src="${getFoodImgUrl(food.food_img)}" alt="${food.food_name}">
                <div>
                    <span class="order-name">${food.food_name}</span>
                    <span class="order-count">${o.count}</span>
                </div>
            </li>
        `
    }
}

renderUsers()
renderFoods()