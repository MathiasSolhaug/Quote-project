const express = require("express")
const fs = require("fs") // fs (file system) brukes for å lese og skrive til filer, her data.json
const app = express()
const port = 3000

// filen der alle quotes blir lagret (vår "database")
// NB: stien er fra prosjektmappen, så serveren må startes derfra (npm run dev)
const dataFile = "./backend/data.json"

// dette får express til å sende filene i frontend-mappen (html, css, js) til nettleseren
app.use(express.static("frontend"))

// dette er nødvendig for å kunne lese JSON-dataen sendt fra frontend (req.body)
app.use(express.json())


// leser alle quotes fra data.json og gjør teksten om til en array
function readQuotes() {
    const data = fs.readFileSync(dataFile, "utf8") // leser filen som tekst
    return JSON.parse(data) // gjør teksten om til en ekte JavaScript-array
}

// lagrer arrayen med quotes i data.json
function saveQuotes(quotes) {
    // JSON.stringify gjør arrayen om til tekst. null, 2 gjør at filen blir pen og lett å lese
    fs.writeFileSync(dataFile, JSON.stringify(quotes, null, 2))
}


// GET alle quotes
app.get("/quotes", (req, res) => {
    const quotes = readQuotes()
    res.json(quotes)
})

// GET dagens quote
// bruker dagen i måneden (1-31) så alle får samme quote hele dagen
app.get("/quote-of-the-day", (req, res) => {
    const quotes = readQuotes()

    // hvis det ikke finnes noen quotes sender vi en feilmelding
    if (quotes.length == 0) {
        res.status(404).send("There are no quotes")
        return
    }

    const day = new Date().getDate()
    const index = day % quotes.length // % (modulo) sørger for at index aldri blir større enn arrayen
    res.json(quotes[index])
})

// GET en tilfeldig quote
app.get("/random-quote", (req, res) => {
    const quotes = readQuotes()

    if (quotes.length == 0) {
        res.status(404).send("There are no quotes")
        return
    }

    // Math.random() gir et tall mellom 0 og 1, ganger med lengden og runder ned for å få en gyldig index
    const randomIndex = Math.floor(Math.random() * quotes.length)
    res.json(quotes[randomIndex])
})

// GET én quote med id
// :id betyr at det som står etter /quotes/ i url-en havner i req.params.id
app.get("/quotes/:id", (req, res) => {
    const quotes = readQuotes()
    const id = req.params.id

    // går gjennom alle quotes og leter etter den med samme id
    for (let i = 0; i < quotes.length; i++) {
        // bruker == fordi id fra url-en er tekst ("3") og id i filen er et tall (3)
        if (quotes[i].id == id) {
            res.json(quotes[i])
            return
        }
    }

    // kjører hvis quoten ikke ble funnet
    res.status(404).send("Quote not found")
})

// POST (legg til) en ny quote
app.post("/quotes", (req, res) => {
    const quotes = readQuotes()

    // henter teksten og forfatteren som frontend sendte
    const text = req.body.text
    const author = req.body.author

    // sjekker at begge feltene er fylt ut
    if (!text || !author) {
        res.status(400).send("You need to write both a quote and an author")
        return
    }

    // den nye quoten får id-en til den siste quoten + 1
    let newId = 1
    if (quotes.length > 0) {
        newId = quotes[quotes.length - 1].id + 1
    }

    const newQuote = {
        id: newId,
        text: text,
        author: author
    }

    quotes.push(newQuote) // legger den nye quoten til på slutten av arrayen
    saveQuotes(quotes) // lagrer i data.json så den ikke forsvinner når serveren restarter
    console.log("Added a new quote:", newQuote)

    // sender den nye quoten tilbake så frontend kan vise den
    res.json(newQuote)
})

// DELETE en quote med id
app.delete("/quotes/:id", (req, res) => {
    const quotes = readQuotes()
    const id = req.params.id

    for (let i = 0; i < quotes.length; i++) {
        if (quotes[i].id == id) {
            quotes.splice(i, 1) // fjerner 1 quote på plass i
            saveQuotes(quotes) // lagrer endringen i data.json
            console.log("Deleted quote with id " + id)
            res.send("Quote deleted")
            return
        }
    }

    res.status(404).send("Quote not found")
})


// starter serveren på port 3000
app.listen(port, () => {
    console.log("Server is running on http://localhost:" + port)
})
