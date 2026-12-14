// diven der alle quotes blir vist
const output = document.getElementById("output")


// viser én quote på siden
// bruker template string (``) så vi kan sette inn variabler med ${}
function showQuote(quote) {
    output.innerHTML = `
        <div class="quote">
            <p class="quote-text">"${quote.text}"</p>
            <p class="quote-author">- ${quote.author} (id: ${quote.id})</p>
        </div>
    `
}

// viser en feilmelding på siden
function showError(message) {
    output.innerHTML = `<p class="error">${message}</p>`
}


// henter dagens quote fra serveren
// async gjør at vi kan bruke await (vente på svar fra serveren)
async function getQuoteOfTheDay() {
    try {
        const response = await fetch("/quote-of-the-day")
        const quote = await response.json() // gjør svaret om fra JSON til et objekt
        showQuote(quote)
    } catch (error) {
        // kjører hvis noe går galt, f.eks. at serveren ikke er startet
        console.log(error)
        showError("Could not get the quote of the day. Is the server running?")
    }
}

// henter en tilfeldig quote fra serveren
// (her brukte jeg .then() i stedet for await, sånn som i tutorialen)
function getRandomQuote() {
    fetch("/random-quote")
        .then(response => response.json())
        .then(quote => {
            showQuote(quote)
        })
        .catch(error => {
            console.log(error)
            showError("Could not get a random quote")
        })
}

// henter alle quotes og viser dem i en liste
async function getAllQuotes() {
    try {
        const response = await fetch("/quotes")
        const quotes = await response.json()

        // hvis lista er tom viser vi en melding i stedet
        if (quotes.length == 0) {
            output.innerHTML = "<p>There are no quotes yet.</p>"
            return
        }

        // tømmer output først, og legger så til én quote om gangen
        output.innerHTML = ""
        for (let i = 0; i < quotes.length; i++) {
            output.innerHTML += `
                <div class="quote">
                    <p class="quote-text">"${quotes[i].text}"</p>
                    <p class="quote-author">- ${quotes[i].author} (id: ${quotes[i].id})</p>
                </div>
            `
        }
    } catch (error) {
        console.log(error)
        showError("Could not get the quotes")
    }
}

// finner én quote med id-en som brukeren skrev inn
async function findQuote() {
    const id = document.getElementById("idInput").value

    // stopper hvis feltet er tomt
    if (id == "") {
        alert("Please write an id first")
        return
    }

    try {
        const response = await fetch("/quotes/" + id)

        // 404 betyr at serveren ikke fant quoten
        if (response.status == 404) {
            showError("There is no quote with id " + id)
            return
        }

        const quote = await response.json()
        showQuote(quote)
    } catch (error) {
        console.log(error)
        showError("Something went wrong")
    }
}

// sletter quoten med id-en som brukeren skrev inn
async function deleteQuote() {
    const id = document.getElementById("idInput").value

    if (id == "") {
        alert("Please write an id first")
        return
    }

    // spør brukeren om de er sikre før vi sletter
    if (!confirm("Are you sure you want to delete quote " + id + "?")) {
        return
    }

    try {
        // method: "DELETE" forteller serveren at vi vil slette
        const response = await fetch("/quotes/" + id, {
            method: "DELETE"
        })

        // serveren sender tilbake vanlig tekst, ikke JSON, så vi bruker .text()
        const message = await response.text()

        // response.ok er true hvis statuskoden er 200-299
        if (response.ok) {
            alert(message)
            getAllQuotes() // viser lista på nytt så man ser at den er borte
        } else {
            showError(message)
        }
    } catch (error) {
        console.log(error)
        showError("Something went wrong")
    }
}

// legger til en ny quote
async function addQuote() {
    // .trim() fjerner mellomrom i starten og slutten
    const text = document.getElementById("textInput").value.trim()
    const author = document.getElementById("authorInput").value.trim()

    if (text == "" || author == "") {
        alert("Please fill in both the quote and the author")
        return
    }

    try {
        const response = await fetch("/quotes", {
            method: "POST",
            // dette forteller serveren at vi sender JSON
            headers: {
                "Content-Type": "application/json"
            },
            // JSON.stringify gjør objektet om til tekst så det kan sendes til serveren
            body: JSON.stringify({ text: text, author: author })
        })

        // hvis serveren svarer med en feil, viser vi feilmeldingen
        if (!response.ok) {
            const message = await response.text()
            showError(message)
            return
        }

        const newQuote = await response.json()
        showQuote(newQuote)

        // tømmer input-feltene
        document.getElementById("textInput").value = ""
        document.getElementById("authorInput").value = ""
    } catch (error) {
        console.log(error)
        showError("Could not add the quote")
    }
}


// viser dagens quote når siden lastes inn
getQuoteOfTheDay()
