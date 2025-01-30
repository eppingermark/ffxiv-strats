import type FightSimulator from "./main";

export default class Step {
    id: string = '';
    name: string = '';
    explanation: string = '';
    sim: FightSimulator;
    action: (sim: FightSimulator) => void = () => {};

    constructor(sim: FightSimulator) {
        this.sim = sim
    }
}
