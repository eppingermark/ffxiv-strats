export default class Vector2 {
    x;
    y;

    constructor(x: number, y: number) {
        this.x = x
        this.y = y
    }

    static default(): Vector2 {
        return new Vector2(0, 0)
    }

    static from(x: number, y: number): Vector2 {
        return new Vector2(x, y)
    }

    multiply(y: number) {
        this.x * y
        this.y * y

        return this
    }
}
