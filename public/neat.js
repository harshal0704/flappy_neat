
const { Neat, methods, architect } = neataptic;

const POPULATION_SIZE = 1000;
const INPUT_SIZE = 4;
const OUTPUT_SIZE = 1;

class NeatPopulation {
    constructor() {
        this.neat = new Neat(
            INPUT_SIZE,
            OUTPUT_SIZE,
            null,
            {
                mutation: [
                    methods.mutation.ADD_NODE,
                    methods.mutation.SUB_NODE,
                    methods.mutation.ADD_CONN,
                    methods.mutation.SUB_CONN,
                    methods.mutation.MOD_WEIGHT,
                    methods.mutation.MOD_BIAS,
                    methods.mutation.MOD_ACTIVATION,
                    methods.mutation.ADD_GATE,
                    methods.mutation.SUB_GATE,
                    methods.mutation.ADD_SELF_CONN,
                    methods.mutation.SUB_SELF_CONN,
                    methods.mutation.ADD_BACK_CONN,
                    methods.mutation.SUB_BACK_CONN,
                ],
                popsize: POPULATION_SIZE,
                mutationRate: 0.3,
                elitism: Math.round(0.1 * POPULATION_SIZE),
                network: new architect.Random(
                    INPUT_SIZE,
                    1,
                    OUTPUT_SIZE
                )
            }
        );
    }

    // Evolve the population
    evolve() {
        this.neat.sort();
        const newPopulation = [];

        // Elitism
        for (let i = 0; i < this.neat.elitism; i++) {
            newPopulation.push(this.neat.population[i]);
        }

        // Breed the next generation
        for (let i = 0; i < POPULATION_SIZE - this.neat.elitism; i++) {
            newPopulation.push(this.neat.getOffspring());
        }

        this.neat.population = newPopulation;
        this.neat.mutate();
        this.neat.generation++;
    }
}
