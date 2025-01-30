import type Entity from "./Entity";
import type FightSimulator from "./main";

interface MarkerConstructor {
    id: string;
    entity: Entity;
    color: string;
    active: boolean;
}

export default class Marker {
    id: string;
    entity: Entity;
    color: string = "";
    active: boolean = true;
    element: HTMLDivElement | undefined = undefined;

    constructor(id: string, entity: Entity) {
        this.id = id
        this.entity = entity
    }

    static from(constructor: MarkerConstructor) {
        const newMarker = new Marker(constructor.id, constructor.entity)

        newMarker.color = constructor.color
        newMarker.active = constructor.active

        return newMarker
    }

    createElement(sim: FightSimulator) {
        this.element = document.createElement('div')
        this.element.style.position = 'absolute'
        this.element.style.borderRadius = '99999px'
        this.element.style.transition = 'all 0.3s'

        this.update(sim)

        return this.element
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

        const positionX = (this.entity.position.x / 100) * bounds.width
        const positionY = (this.entity.position.y / 100) * bounds.height

        this.element.style.backgroundColor = this.color
        this.element.style.height = `${bounds.height * 0.025}px`
        this.element.style.width = `${bounds.width * 0.025}px`
        this.element.style.top = `${((positionY - bounds.height * 0.025 / 2) + offset.y)}px`
        this.element.style.left = `${(positionX - bounds.width * 0.025 / 2) + offset.x}px`
        this.element.style.display = this.active ? 'initial' : 'none'
    }
}
