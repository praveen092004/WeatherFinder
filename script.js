const API_KEY = "7568ee787ca17b8181984af9454c4151"
const search = document.getElementById("search")
const resultContainer = document.getElementById("result")

search.addEventListener('search', (e) => {
    const data = e.target.value.trim();
    console.log(e.target.value)
    console.log(data)
    if(!data) return;
    findLocation(data)
})

async function findLocation(location) {
    resultContainer.innerHTML = "<h2>Loading...</h2>"

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`

    const response = await fetch(url)
    const data = await response.json()

    if(data.cod !== 200) {
        resultContainer.innerHTML = `<h2> City not found. Try again.</h2>`
        return
    }

    fetchlocation(data)
}

function fetchlocation(data) {
    resultContainer.innerHTML = ""

    const card = document.createElement("div");

    card.classList.add("display")

    card.innerHTML = `
        <div class = "display-info">
            <h2>${data.weather[0].main}</h2>
            <h3>Temperature : ${data.main.temp}</h3>
            <h3>Pressure : ${data.main.pressure}</h3>
            <h3>humidity : ${data.main.humidity}</h3>
        </div>`

    resultContainer.appendChild(card)
}