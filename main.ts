import fs from "node:fs"

const fileName = fs.readdirSync("/input")[0]
const inputText = fs.readFileSync("/input/" + fileName, "utf8")
const lines = inputText.split("\n")
if (!lines.at(-1)) lines.pop()
const outputText = lines.map(line => [...line].reverse().join("") + "\n").join("")
fs.writeFileSync("/output/" + fileName.slice(0, -3) + ".out", outputText)
