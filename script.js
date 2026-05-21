 function extractNumbers(str) {
    return str
        .split('')
        .filter(char => !isNaN(char) && char !== ' ')
        .map(Number)
}
console.log(extractNumbers("a1fg5hj6"))


function fibonacci(a = 0, b = 1) {
    if (a > 144) return
    console.log(a)
    setTimeout(() => {
        fibonacci(b, a + b)
    }, 1000)
}
fibonacci()


async function getFakeStoreTitles() {
    try {
        const response = await fetch('https://fakestoreapi.com/products')
        const data = await response.json()
        data.forEach(product => {
            console.log(product.title)
        })
    } catch (error) {
        console.log('Ошибка:', error)
    }
}
getFakeStoreTitles()


const buttons = document.getElementById('btn-container')
if (buttons) {
    buttons.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON') {
            document.body.style.backgroundColor = event.target.textContent
        }
    })
}


const toggleBtn = document.getElementById('menu-toggle')
const menu = document.getElementById('menu')

if (toggleBtn && menu) {
    toggleBtn.addEventListener('click', () => {
        menu.classList.toggle('hidden')
    })

    menu.addEventListener('click', (event) => {
        if (event.target.tagName === 'LI') {
            const currentActive = menu.querySelector('.active')
            if (currentActive) {
                currentActive.classList.remove('active')
            }
            event.target.classList.add('active')
        }
    })
}


let count = 0
const counter = document.getElementById('counter')
if (counter) {
    const interval = setInterval(() => {
        count++
        counter.textContent = count
        if (count >= 100) {
            clearInterval(interval)
        }
    }, 1)
}


async function loadLocalProducts() {
    try {
        const response = await fetch('./products.json')
        const data = await response.json()
        const productsContainer = document.getElementById('catalog')

        if (productsContainer) {
            const filteredProducts = data.filter(product => product.inStock)
            filteredProducts.forEach(product => {
                const card = document.createElement('div')
                card.classList.add('product-card')
                card.innerHTML = `
                    <h3>${product.name}</h3>
                    <p>Цена: ${product.price}$</p>
                `
                productsContainer.append(card)
            })
        }
    } catch (error) {
        console.log('Ошибка в задании 7:', error)
    }
}
loadLocalProducts()


const loadBtn = document.getElementById('load-btn')
const search = document.getElementById('search-input')
const productsListContainer = document.getElementById('products-list')

let allProducts = []

function renderProducts(products) {
    if (!productsListContainer) return
    productsListContainer.innerHTML = ''
    
    products.forEach(product => {
        const card = document.createElement('div')
        card.classList.add('shop-item')
        card.innerHTML = `
            <h3>${product.title}</h3>
            <p>Цена: ${product.price}$</p>
            <p>Рейтинг: ${product.rating ? product.rating.rate : '—'}</p>
        `
        productsListContainer.append(card)
    })
}

async function loadApiProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products')
        const data = await response.json()
        allProducts = data
        renderProducts(allProducts)
        
        if (search) {
            search.disabled = false
            search.placeholder = "Поиск..."
        }
    } catch (error) {
        console.log('Ошибка в задании 8:', error)
    }
}

if (loadBtn) {
    loadBtn.addEventListener('click', () => {
        loadApiProducts()
    })
}

if (search) {
    search.addEventListener('input', (event) => {
        const value = event.target.value.toLowerCase()
        const filtered = allProducts.filter(product =>
            product.title.toLowerCase().includes(value)
        )
        renderProducts(filtered)
    })
}