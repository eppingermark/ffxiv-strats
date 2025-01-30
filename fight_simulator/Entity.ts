import type EntityState from "./EntityState";
import type FightSimulator from "./main";
import Vector2 from "./Vector2";

interface EntityConstructor {
    name: string;
    id: string;
    image: string;
    size: Vector2;
    position: Vector2;
    zIndex?: number;
    active?: boolean;
}

export default class Entity {
    name: string = "";
    id: string = "";
    image: string = "";
    size: Vector2 = Vector2.default();
    position: Vector2 = Vector2.default();
    rotation: number = 0;
    element: HTMLImageElement | undefined = undefined;
    zIndex: number = 0;
    active: boolean = true;
    activeCast: string = "";
    activeCastbarElement: HTMLDivElement | undefined = undefined;

    constructor(name: string, id: string) {
        this.name = name
        this.id = id
    }

    static from(obj: EntityConstructor): Entity {
        if (obj.active === null || obj.active === undefined) [
            obj.active = true
        ]

        const entity = new Entity(obj.name, obj.id)
        entity.image = obj.image
        entity.size = obj.size
        entity.position = obj.position
        entity.zIndex = obj.zIndex || 0
        entity.active = Boolean(obj.active)
        return entity
    }
    createElement(sim: FightSimulator): HTMLDivElement {
        if (this.element) {
            return this.element
        }

        this.element = document.createElement('img')
        this.update(sim)

        return this.element
    }

    cast(spell: string) {
        this.activeCast = spell
    }

    update(sim: FightSimulator) {
        if (!this.element) {
            return
        }

        const bounds = sim.getBaseplateBound()
        const offset = sim.getBaseplateOffset()

        if (!bounds || !offset) {
            throw new Error('Battlefield element does not exist yet.')
        }

        const sizeX = (this.size.x / 100) * bounds.width
        const sizeY = (this.size.y / 100) * bounds.height
        const positionX = (this.position.x / 100) * bounds.width
        const positionY = (this.position.y / 100) * bounds.height

        this.element.classList.add('fight-sim--entity')
        this.element.style.height = `${sizeY}px`
        this.element.style.width = `${sizeX}px`
        this.element.src = this.image
        this.element.style.top = `${(positionY - sizeY / 2) + offset.y}px`
        this.element.style.left = `${(positionX - sizeX / 2) + offset.x}px`
        this.element.title = this.name
        this.element.style.transform = `rotate(${this.rotation}deg)`
        this.element.style.zIndex = `${this.zIndex}`
        this.element.style.display = this.active ? 'flex' : 'none'

        this.activeCastbarElement?.remove()
        this.activeCastbarElement = undefined

        if (this.activeCast) {
            this.activeCastbarElement = document.createElement('div')
            this.activeCastbarElement.innerText = this.activeCast
            this.activeCastbarElement.classList.add('fight-sim--cast-bar')
            this.activeCastbarElement.style.top = `${(positionY - 0.05 * bounds.height / 2) + offset.y - (sizeY)}px`
            this.activeCastbarElement.style.left = `${(positionX - 0.25 * bounds.width / 2) + offset.x}px`
            this.activeCastbarElement.style.width = `${0.25 * bounds.width}px`
            this.activeCastbarElement.style.height = `${0.05 * bounds.height}px`
            this.activeCastbarElement.style.fontSize = `${0.025 * bounds.height}px`

            const barElement = document.createElement('progress')
            barElement.max = 100
            barElement.value = 40
            barElement.style.width = '100%'
            barElement.style.height = `${0.025 * bounds.height}px`
            barElement.classList.add('fight-sim--cast-progress')
            this.activeCastbarElement.appendChild(barElement)

            

            this.element.parentElement?.appendChild(this.activeCastbarElement)
            this.activeCast = ''
        }
    }
}
