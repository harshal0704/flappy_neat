
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const win_width = canvas.width;
const win_height = canvas.height;

let generation = 1;
let population;
let pipes = [];
let ground;
let game_over = false;
let pipe_timer = 0;
let score = 0;

const images = {};

function preloadImages(callback) {
    const assetSources = {
        background: 'assets/background.png',
        bird: 'assets/bird_mid.png',
        pipe_top: 'assets/pipe_top.png',
        pipe_bottom: 'assets/pipe_bottom.png',
        ground: 'assets/ground.png'
    };

    let loadedImages = 0;
    const numImages = Object.keys(assetSources).length;

    for (const key in assetSources) {
        images[key] = new Image();
        images[key].src = assetSources[key];
        images[key].onload = () => {
            loadedImages++;
            if (loadedImages === numImages) {
                callback();
            }
        };
    }
}

function setup() {
    population = new NeatPopulation();
    ground = new Ground();
    pipes.push(new Pipe());
    for (let i = 0; i < population.neat.population.length; i++) {
        population.neat.population[i].bird = new Bird();
    }
    gameLoop();
}

function gameLoop() {
    if (game_over) {
        // Handle game over logic
        return;
    }

    update();
    draw();

    requestAnimationFrame(gameLoop);
}

function update() {
    let all_dead = true;
    for (let i = 0; i < population.neat.population.length; i++) {
        if (population.neat.population[i].bird.alive) {
            all_dead = false;
            break;
        }
    }

    if (all_dead) {
        game_over = true;
        population.evolve();
        for (let i = 0; i < population.neat.population.length; i++) {
            population.neat.population[i].bird = new Bird();
        }
        pipes = [];
        score = 0;
        game_over = false;
        generation++;
    }

    if (pipe_timer > 0) {
        pipe_timer--;
    } else {
        pipes.push(new Pipe());
        pipe_timer = Math.floor(Math.random() * (120 - 80 + 1)) + 80;
    }

    let speed = 3 + Math.floor(score / 10);

    for (let i = pipes.length - 1; i >= 0; i--) {
        pipes[i].speed = speed;
        pipes[i].update();

        for (let j = 0; j < population.neat.population.length; j++) {
            if (population.neat.population[j].bird.passes(pipes[i])) {
                score++;
            }
        }

        if (pipes[i].isOffscreen()) {
            pipes.splice(i, 1);
        }
    }

    ground.speed = speed;
    ground.update();
    for (let i = 0; i < population.neat.population.length; i++) {
        population.neat.population[i].bird.update(pipes, population.neat.population[i]);
    }
}

function draw() {
    ctx.drawImage(images.background, 0, 0, win_width, win_height);

    for (let pipe of pipes) {
        pipe.draw(ctx);
    }

    ground.draw(ctx);
    for (let i = 0; i < population.neat.population.length; i++) {
        population.neat.population[i].bird.draw(ctx);
    }

    // Draw generation and score
    ctx.fillStyle = 'white';
    ctx.font = '26px Segoe UI';
    ctx.fillText('Generation: ' + population.neat.generation, 400, 30);
    ctx.fillText('Score: ' + score, 20, 30);
}

preloadImages(setup);

