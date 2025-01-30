import type Entity from "./Entity";
import Vector2 from "./Vector2";

export default class EntityState {
    id: string = "";
    image: string = "";
    size: Vector2 = Vector2.default();
    position: Vector2 = Vector2.default();
    rotation: number = 0;
    zIndex: number = 0;
    active: boolean = true;

    static fromEntity(ent: Entity): EntityState {
        const state = new EntityState()

        state.id = ent.id
        state.image = ent.image
        state.size = ent.size
        state.position = ent.position
        state.rotation = ent.rotation
        state.zIndex = ent.zIndex
        state.active = ent.active

        return state
    }

    toEntity(ent: Entity) {
        ent.image = this.image
        ent.size = this.size
        ent.position = this.position
        ent.rotation = this.rotation
        ent.zIndex = this.zIndex
        ent.active = this.active
    }
}
