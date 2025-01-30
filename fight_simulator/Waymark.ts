import type FightSimulator from "./main";
import type Vector2 from "./Vector2";

export type WaymarkID = 'A' | 'B' | 'C' | 'D' | '1' | '2' | '3' | '4'

const markerColorMap: Record<WaymarkID, string> = {
    A: "rgb(237, 120, 233)",
    B: "rgb(239, 237, 134)",
    C: "rgb(132, 197, 255)",
    D: "rgb(237, 120, 233)",
    1: "rgb(237, 120, 233)",
    2: "rgb(239, 237, 134)",
    3: "rgb(132, 197, 255)",
    4: "rgb(237, 120, 233)"
}

export default class Waymark {
    id: WaymarkID;
    position: Vector2;
    color: string;
    round: boolean;
    element: HTMLDivElement | undefined = undefined

    constructor(id: WaymarkID, position: Vector2) {
        this.id = id
        this.position = position

        switch (id) {
            case "A":
            case "B":
            case "C":
            case "D":
                this.round = true
                break;
            case "1":
            case "2":
            case "3":
            case "4":
                this.round = false
                break;
        }

        this.color = markerColorMap[id]
    }

    createElement(sim: FightSimulator): HTMLDivElement {
        if (this.element) {
            return this.element
        }

        const bounds = sim.getBaseplateBound()
        const offset = sim.getBaseplateOffset()

        if (!bounds || !offset) {
            throw new Error('Battlefield element does not exist yet.')
        }

        const size = Math.round(bounds.width * 0.075)
        const positionX = (this.position.x / 100) * bounds.width
        const positionY = (this.position.y / 100) * bounds.height

        this.element = document.createElement('div')
        this.element.style.position = 'absolute'
        this.element.style.display = 'flex'
        this.element.style.alignItems = 'center'
        this.element.style.justifyContent = 'center'
        this.element.style.height = `${size}px`
        this.element.style.width = `${size}px`
        this.element.style.border = `2px dashed ${this.color}`
        this.element.style.top = `${(positionY - size / 2) + offset.y}px`
        this.element.style.left = `${(positionX - size / 2) + offset.x}px`
        this.element.innerText = this.id
        this.element.style.color = this.color
        this.element.style.fontWeight = '700'
        this.element.style.fontSize = `${size * 0.5}px`
        this.element.style.userSelect = 'none'

        if (this.round) {
            this.element.style.borderRadius = '9999px'
        }

        return this.element
    }
}
