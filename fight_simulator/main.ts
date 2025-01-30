import type { AOE } from "./Aoe"
import type Entity from "./Entity"
import EntityState from "./EntityState"
import type { WaymarkID } from "./Waymark"
import Waymark from "./Waymark"
import Step from "./Step"
import type Tether from "./Tether"
import Vector2 from "./Vector2"
import type Marker from "./Marker"

type WritableKeys<T> = {
    [K in keyof T]: T[K] extends (...args: any[]) => any ? never : K;
}[keyof T];

type WritableEntity = Pick<Entity, WritableKeys<Entity>>

export default class FightSimulator {
    private entities: Entity[] = []
    private baseplate: HTMLImageElement | undefined = undefined
    private aoeCanvas: HTMLCanvasElement | undefined = undefined
    private waymarks: Waymark[] = []
    private steps: Step[] = []
    private aoes: AOE[] = []
    private tethers: Tether[] = []
    private markers: Marker[] = []
    private onStepEvent: ((step: Step) => void) | undefined = undefined

    private battlefieldImage: string = ""
    private battlefieldClasses: string[] = []

    private entityStates: Record<string, EntityState[]> = {}
    private activeTethers: Record<string, Record<string, boolean>> = {}
    private activeMarkers: Record<string, Record<string, boolean>> = {}
    private currentStep: string | undefined = undefined

    private isLoaded: boolean = false

    constructor() {}

    addEntity(ent: Entity) {
        this.entities.push(ent)
    }

    setBaseplateImage(img: string) {
        this.battlefieldImage = img

        if (this.baseplate) {
            this.baseplate.src = img
        }
    }

    setBaseplateClasses(classes: string[]) {
        this.battlefieldClasses = classes

        if (this.baseplate) {
            this.baseplate.className = ''
            this.baseplate.classList.add(...classes)
        }
    }

    addWaymark(id: WaymarkID, position: Vector2) {
        this.waymarks.push(new Waymark(id, position))
    }

    apply(element: HTMLDivElement) {
        if (this.isLoaded) return
        
        element.style.position = 'relative'

        this.baseplate = document.createElement('img')
        this.baseplate.src = this.battlefieldImage
        this.baseplate.classList.add(...this.battlefieldClasses)
        element.appendChild(this.baseplate)

        this.aoeCanvas = document.createElement('canvas')
        this.aoeCanvas.style.position = 'absolute'
        this.aoeCanvas.width = 1000
        this.aoeCanvas.height = 1000
        element.appendChild(this.aoeCanvas)

        const resizeHandler = () => {
            this.redraw()
            this.changeStep(this.currentStep || '')
        }

        window.addEventListener('resize', resizeHandler)
        this.isLoaded = true

        // fixes some arbitrary drawing error that probably has something to do with paddings...
        setTimeout(() => this.redraw(), 1000)
    }

    unload() {
        if (!this.isLoaded) return

        // Clean up DOM elements
        this.baseplate?.remove()
        this.aoeCanvas?.remove()
        
        // Clean up entities
        this.entities.forEach(ent => {
            ent.element?.remove()
            ent.element = undefined
        })

        // Clean up waymarks
        this.waymarks.forEach(waymark => {
            waymark.element?.remove()
            waymark.element = undefined
        })

        // Clean up tethers
        this.tethers.forEach(tether => {
            tether.element?.remove()
            tether.element = undefined
        })

        // Clean up markers
        this.markers.forEach(marker => {
            marker.element?.remove()
            marker.element = undefined
        })

        this.baseplate = undefined
        this.aoeCanvas = undefined
        this.isLoaded = false
    }

    getBaseplateBound(): DOMRect | undefined {
        return this.baseplate?.getClientRects()[0]
    }

    getBaseplate() {
        return this.baseplate
    }

    getBaseplateOffset(): Vector2 {
        return Vector2.from(
            this.baseplate?.offsetLeft || 0,
            this.baseplate?.offsetTop || 0
        )
    }

    addStep({id, name, exp, act}: {id: string, name: string, exp: string, act: (sim: FightSimulator) => void}) {
        const step = new Step(this)
        step.id = id
        step.name = name
        step.explanation = exp
        step.action = act
        this.steps.push(step)

        return step
    }

    getSteps(): Step[] {
        return this.steps
    }

    connectOnStepChange(action: (step: Step) => void) {
        this.onStepEvent = action
    }

    changeStep(id: string, save: boolean = true, skipStepCheck: boolean = false) {
        const nextStep = this.steps.find(x => x.id == id)

        if (!nextStep) {
            throw new Error('Step not found')
        }

        if (!skipStepCheck) {
            const currentStepIndex = this.steps.indexOf(this.steps.find(x => x.id == this.currentStep || "") as Step)
            const stepToChangeIndex = this.steps.indexOf(nextStep)

            if (currentStepIndex + 1 != stepToChangeIndex) {
                this.steps.forEach(step => {
                    const index = this.steps.indexOf(step)

                    if (index > currentStepIndex && index < stepToChangeIndex) {
                        this.changeStep(step.id, skipStepCheck = true)
                    }
                })
            }
        }

        this.currentStep = nextStep.id
        this.aoes.length = 0

        if (this.onStepEvent) {
            this.onStepEvent(nextStep)
            nextStep.action(this)

            if (save && !this.entityStates[nextStep.id]) {
                const state: EntityState[] = []

                this.entities.forEach(ent => {
                    state.push(EntityState.fromEntity(ent))
                })

                this.entityStates[nextStep.id] = state
            }

            if (save && !this.activeTethers[nextStep.id]) {
                this.activeTethers[nextStep.id] = Object.fromEntries(this.tethers.map(tether => {
                    return [tether.id, tether.active]
                }))
            }

            if (save && !this.activeMarkers[nextStep.id]) {
                this.activeMarkers[nextStep.id] = Object.fromEntries(this.markers.map(marker => {
                    return [marker.id, marker.active]
                }))
            }
        }

        if (this.onStepEvent) {
            this.onStepEvent(nextStep)
        }

        if (this.entityStates[nextStep.id]) {
            this.entityStates[nextStep.id].forEach(state => {
                const ent = this.getEntity(state.id)

                if (!ent) {
                    return
                }

                state.toEntity(ent)
            })
        }

        if (this.activeTethers[nextStep.id]) {
            Object.entries(this.activeTethers[nextStep.id]).forEach(([id, active]) => {
                const tether = this.getTether(id)

                if (tether) {
                    tether.active = active
                }
            })
        }

        if (this.activeMarkers[nextStep.id]) {
            Object.entries(this.activeMarkers[nextStep.id]).forEach(([id, active]) => {
                const marker = this.getMarker(id)

                if (marker) {
                    marker.active = active
                }
            })
        }

        const aoeCtx = this.aoeCanvas?.getContext('2d')
        aoeCtx?.clearRect(0, 0, this.aoeCanvas?.width || 0, this.aoeCanvas?.height || 0)

        this.update()
    }

    getEntity(id: string) {
        return this.entities.find(x => x.id == id)
    }

    bulkSetProperties(entities: string[], props: Partial<WritableEntity>) {
        entities.forEach(entId => {
            const ent = this.getEntity(entId)
            if (!ent) return

            Object.entries(props).forEach(([propKey, propValue]) => {
                const key = propKey as keyof Entity;
                // @ts-expect-error helllo stupid ass error !!!
                ent[key] = propValue as Entity[keyof Entity];
            });
        })
    }

    bulkGetEntity(entities: string[]): (Entity | undefined)[] {
        const found: (Entity | undefined)[] = []

        entities.forEach(x => {
            found.push(this.getEntity(x))
        })

        return found
    }

    bulkSetPosition(positions: Record<string, Vector2>) {
        Object.entries(positions).forEach(([id, position]) => {
            const ent = this.getEntity(id)

            if (ent) {
                ent.position = position
            }
        })
    }

    addAOE(aoe: AOE) {
        this.aoes.push(aoe)
    }

    bulkAddAOE(aoes: AOE[]) {
        aoes.forEach(aoe => {
            this.aoes.push(aoe)
        })
    }

    getAoeCanvas() {
        return this.aoeCanvas
    }

    addTether(tether: Tether) {
        this.tethers.push(tether)
    }

    getTether(id: string) {
        return this.tethers.find(t => t.id == id)
    }

    addMarker(marker: Marker) {
        this.markers.push(marker)
    }

    getMarker(id: string) {
        return this.markers.find(m => m.id == id)
    }

    private update() {
        this.entities.forEach(ent => {
            ent.update(this)
        })

        this.tethers.forEach(tethers => {
            tethers.update(this)
        })

        this.markers.forEach(markers => {
            markers.update(this)
        })

        this.aoes.forEach((aoe, index) => {
            aoe.draw(this)
            delete this.aoes[index]
        })
    }

    redraw() {
        if (!this.isLoaded) return
        if (this.aoeCanvas) {
            const baseplateBounding = this.baseplate?.getBoundingClientRect()
            this.aoeCanvas.style.height = String(baseplateBounding?.height || 0) + 'px'
            this.aoeCanvas.style.width = String(baseplateBounding?.width || 0) + 'px'
            this.aoeCanvas.style.top = String(this.baseplate?.offsetTop || 0) + 'px'
            this.aoeCanvas.style.left = String(this.baseplate?.offsetLeft || 0) + 'px'
        }

        this.waymarks.forEach(waymark => {
            if (waymark.element) {
                waymark.element?.remove()
                waymark.element = undefined
            }

            const element = waymark.createElement(this)
            this.baseplate?.parentElement?.appendChild(element)
        })

        this.entities.forEach(ent => {
            if (ent.element) {
                ent.element?.remove()
                ent.element = undefined
            }

            const element = ent.createElement(this)
            this.baseplate?.parentElement?.appendChild(element)
        })

        this.tethers.forEach(tether => {
            if (tether.element) {
                tether.element.remove()
                tether.element = undefined
            }

            const element = tether.createElement(this)
            this.baseplate?.parentElement?.appendChild(element)
        })

        this.markers.forEach(marker  => {
            if (marker.element) {
                marker.element.remove()
                marker.element = undefined
            }

            const element = marker.createElement(this)
            this.baseplate?.parentElement?.appendChild(element)
        })
    }
}
