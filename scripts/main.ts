import conversations from '../data/conversations.json'
import { initGl } from './shaders'

// @ts-ignore
// @ts-ignore

let saveGame = ""

const convoIds = new Map(conversations.map((obj, idx) => [obj.id, idx]))

//let choiceStack: 

function processConvo(id: string, multi_choice: boolean | undefined) {
    if (!convoIds.has(id)) {
        return
    }
    let convo = conversations[convoIds.get(id)!]

    let textBox = addTextBox(convo.text)

    if (convo.choices && !multi_choice) {
        let choices = document.getElementById("text-select")!
        for (const choice of convo.choices) {
            let button = document.createElement("button")
            button.innerText = choice.text
            button.classList.add("choice")
            button.addEventListener("click", () => {
                let p2 = document.createElement('p')
                p2.classList.add("choice")
                p2.innerText = `> ${choice.text}`
                textBox.appendChild(p2)
                if (choice.multi_choice) {
                    button.disabled = true
                } else {
                    while (choices.lastChild instanceof HTMLButtonElement) {
                        choices.removeChild(choices.lastChild)
                    }
                }
                processConvo(choice.next, choice.multi_choice)
            })
            choices.appendChild(button)
        }
    }
    if (convo.next) {
        processConvo(convo.next, false)
    }
}

processConvo("intro-1", false)

// TODO replay all choices from the save game so you can see what you did even if you close the page


function addTextBox(text: string): HTMLElement {
    let textBox = document.getElementById('textbox')!
    let p = document.createElement('p')
    textBox.appendChild(p)
    p.innerText = text
    return textBox;
}

initGl()
