import type FightSimulator from "./main";
import type Vector2 from "./Vector2";

export interface AOE {
    draw(sim: FightSimulator): void
}

export class LineAOE implements AOE {
    from: Vector2
    to: Vector2
    thickness: number
    color: string

    constructor(lineAoeConstructor: {
        from: Vector2,
        to: Vector2,
        thickness: number,
        color: string
    }) {
        this.from = lineAoeConstructor.from
        this.to = lineAoeConstructor.to
        this.thickness = lineAoeConstructor.thickness
        this.color = lineAoeConstructor.color
    }

    draw(sim: FightSimulator): void {
        const canvas = sim.getAoeCanvas()

        if (!canvas) {
            return
        }

        const ctx = canvas.getContext('2d')

        if (!ctx) {
            return
        }

        ctx.strokeStyle = this.color
        ctx.lineWidth = this.thickness

        ctx.beginPath()
        ctx.moveTo(this.from.x * 10, this.from.y * 10)
        ctx.lineTo(this.to.x * 10, this.to.y * 10)
        ctx.stroke()
    }
}

export class ArcAOE implements AOE {
    at: Vector2
    radius: number
    direction: number
    thickness: number
    color: string

    constructor(arcAoeConstructor: {
        at: Vector2,
        radius: number,
        direction: number,
        thickness: number,
        color: string
    }) {
        this.at = arcAoeConstructor.at
        this.radius = arcAoeConstructor.radius
        this.direction = arcAoeConstructor.direction
        this.thickness = arcAoeConstructor.thickness
        this.color = arcAoeConstructor.color
    }

    draw(sim: FightSimulator): void {
        const canvas = sim.getAoeCanvas()

        if (!canvas) {
            return
        }

        const ctx = canvas.getContext('2d')

        if (!ctx) {
            return
        }

        ctx.strokeStyle = this.color
        ctx.lineWidth = this.thickness

        const directionRadians = (this.direction * Math.PI) / 180
        const halfArc = (this.thickness * Math.PI) / 180
        const startAngle = directionRadians - halfArc
        const endAngle = directionRadians + halfArc

        ctx.lineWidth = 2
        ctx.fillStyle = this.color

        ctx.beginPath();
        ctx.moveTo(this.at.x * 10, this.at.y * 10);
        ctx.arc(
            this.at.x * 10,
            this.at.y * 10,
            this.radius,
            startAngle,
            endAngle
        );
        ctx.closePath();
        ctx.fill();
    }
}

export class CircleAOE implements AOE {
    at: Vector2
    radius: number
    color: string

    constructor(arcAoeConstructor: {
        at: Vector2,
        radius: number,
        color: string
    }) {
        this.at = arcAoeConstructor.at
        this.radius = arcAoeConstructor.radius
        this.color = arcAoeConstructor.color
    }

    draw(sim: FightSimulator): void {
        const canvas = sim.getAoeCanvas()

        if (!canvas) {
            return
        }

        const ctx = canvas.getContext('2d')

        if (!ctx) {
            return
        }

        ctx.strokeStyle = this.color

        ctx.lineWidth = 2
        ctx.fillStyle = this.color

        ctx.beginPath();
        ctx.moveTo(this.at.x * 10, this.at.y * 10);
        ctx.arc(
            this.at.x * 10,
            this.at.y * 10,
            this.radius,
            0,
            2 * Math.PI
        );
        ctx.closePath();
        ctx.fill();
    }
}

export class DonutAOE implements AOE {
    at: Vector2
    fromRadius: number
    toRadius: number
    color: string

    constructor(donutAoeConstructor: {
        at: Vector2,
        fromRadius: number,
        toRadius: number,
        color: string
    }) {
        this.at = donutAoeConstructor.at
        this.fromRadius = donutAoeConstructor.fromRadius
        this.toRadius = donutAoeConstructor.toRadius
        this.color = donutAoeConstructor.color
    }

    draw(sim: FightSimulator): void {
        const canvas = sim.getAoeCanvas()

        if (!canvas) {
            return
        }

        const ctx = canvas.getContext('2d')

        if (!ctx) {
            return
        }

        ctx.strokeStyle = this.color

        ctx.lineWidth = 2
        ctx.fillStyle = this.color

        ctx.beginPath();
        ctx.moveTo(this.at.x * 10, this.at.y * 10);

        ctx.arc(
            this.at.x * 10,
            this.at.y * 10,
            this.toRadius,
            0,
            2 * Math.PI
        );
        ctx.arc(
            this.at.x * 10,
            this.at.y * 10,
            this.fromRadius,
            0,
            2 * Math.PI,
            true
        );
        

        ctx.closePath();
        ctx.fill();
    }
}
