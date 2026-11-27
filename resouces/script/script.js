async function loadSeries() {
    const RESPONSE = await fetch("https://api.tvmaze.com/shows")

    return await RESPONSE.json()
}

let dados = await loadSeries();

console.log(dados)

let body = document.querySelector("body")

dados.forEach(element => {
    body.innerHTML+= 
`
<div class = "container">
<h1>Serie</h1>

<h2>${element.name}</h2>
<img src="${element.image.medium}">
<p>${element.genres}</p>
<p>${element.premiered}</p>
<p>${element.language}</p>
<p>${element.summary}</p>
<p>${element.status}</p>
</div>
`
});
