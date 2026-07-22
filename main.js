const three_box = document.querySelector(".three_box")

const body = document.querySelector("body")

const darkButton = document.querySelector(".darkButton")

darkButton.addEventListener("click", () => {
    body.classList.toggle("darkmode")
})

let applink = "https://fakestoreapi.com/products"

const dataBase = async (link) => {
    const request = await fetch(link)
    const response = await request.json();
    WriteData(response)
}

dataBase(applink)

const WriteData = (data) => {
    data.map((item) => {
        return three_box.innerHTML += `  
         <div class="three_card">
        <div class="heart">
            <i class="fa fa-heart" aria-hidden="true"></i>
        </div>
        <img src= ${item.image} alt="">
        <p>${item.description.slice(0, 20) + "..."}</p>
        <div class="card_title"><h1>${item.title.slice(0, 10) + "..."}</h1></div>
            <h2>${item.price}$</h2>
            <button>${item.category}</button>
        </div>

        `
    }

    )
}