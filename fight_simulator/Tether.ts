import type Entity from "./Entity";
import type FightSimulator from "./main";
import Vector2 from "./Vector2";

interface TetherConstructor {
    id: string
    first: Entity,
    second: Entity,
    color: string,
    width: number,
    active?: boolean
}

export default class Tether {
    id: string
    firstEntity: Entity
    secondEntity: Entity
    color: string = ""
    width: number = 0
    active: boolean = true
    element: HTMLDivElement | undefined = undefined

    constructor(id: string, first: Entity, second: Entity) {
        this.id = id
        this.firstEntity = first
        this.secondEntity = second
    }

    static from(tetherConstructor: TetherConstructor) {
        if (tetherConstructor.active === undefined || tetherConstructor.active === null) {
            tetherConstructor.active = true
        }

        const newTether = new Tether(
            tetherConstructor.id,
            tetherConstructor.first,
            tetherConstructor.second
        )
        newTether.color = tetherConstructor.color
        newTether.width = tetherConstructor.width
        newTether.active = tetherConstructor.active

        return newTether
    }

    break() {
        this.active = false
    }

    createElement(sim: FightSimulator): HTMLDivElement {
        if (this.element) {
            return this.element
        }

        const bounds = sim.getBaseplateBound()
        const offset = sim.getBaseplateOffset()

        if (!bounds || !offset) {
            throw new Error('Battlefield doesn\'t exist yet.')
        }

        const firstPosX = ((this.firstEntity.position.x / 100) * bounds.width) + offset.x
        const firstPosY = ((this.firstEntity.position.y / 100) * bounds.height) + offset.y
        const secondPosX = ((this.secondEntity.position.x / 100) * bounds.width) + offset.x
        const secondPosY = ((this.secondEntity.position.y / 100) * bounds.height) + offset.y
        const xDiff = secondPosX - firstPosX
        const yDiff = secondPosY - firstPosY
        const length = Math.sqrt(xDiff * xDiff + yDiff * yDiff)
        const angle = Math.atan2(yDiff, xDiff) * (180 / Math.PI)
        const thickness = (this.width / 100) * bounds.height
        const x = Math.min(firstPosX, secondPosX) + Math.abs(xDiff / 2)
        const y = Math.min(firstPosY, secondPosY) + Math.abs(yDiff / 2)

        this.element = document.createElement('div')
        this.element.style.display = this.active ? 'initial' : 'none'
        this.element.style.position = 'absolute'
        this.element.style.backgroundColor = this.color
        this.element.style.height = `${thickness}px`
        this.element.style.width = `${length}px`
        this.element.style.left = `${x - length / 2}px`
        this.element.style.top = `${y - thickness / 2}px`
        this.element.style.transform = `rotate(${angle}deg)`
        this.element.style.transformOrigin = 'center'
        this.element.style.transition = 'all 0.3s'

        return this.element
    }

    update(sim: FightSimulator) {
        const firstEL = this.firstEntity.element
        const secondEL = this.secondEntity.element
        const bounds = sim.getBaseplateBound()
        const offset = sim.getBaseplateOffset()

        if (!bounds || !offset || !firstEL || !secondEL || !this.element) {
            return
        }

        const firstPosX = ((this.firstEntity.position.x / 100) * bounds.width) + offset.x
        const firstPosY = ((this.firstEntity.position.y / 100) * bounds.height) + offset.y
        const secondPosX = ((this.secondEntity.position.x / 100) * bounds.width) + offset.x
        const secondPosY = ((this.secondEntity.position.y / 100) * bounds.height) + offset.y
        const xDiff = secondPosX - firstPosX
        const yDiff = secondPosY - firstPosY
        const length = Math.sqrt(xDiff * xDiff + yDiff * yDiff)
        const angle = Math.atan2(yDiff, xDiff) * (180 / Math.PI)
        const thickness = (this.width / 100) * bounds.height
        const x = Math.min(firstPosX, secondPosX) + Math.abs(xDiff / 2)
        const y = Math.min(firstPosY, secondPosY) + Math.abs(yDiff / 2)

        this.element.style.display = this.active ? 'initial' : 'none'
        this.element.style.position = 'absolute'
        this.element.style.backgroundColor = this.color
        this.element.style.height = `${thickness}px`
        this.element.style.width = `${length}px`
        this.element.style.left = `${x - length / 2}px`
        this.element.style.top = `${y - thickness / 2}px`
        this.element.style.transform = `rotate(${angle}deg)`
        this.element.style.transformOrigin = 'center'
    }
}
