
class Bird {
    constructor() {
        this.x = 100;
        this.y = 250;
        this.vel = 0;
        this.flap = false;
        this.alive = true;
        this.on_ground = false;
        this.width = 34;
        this.height = 24;
        this.passed = false;
    }

    draw(ctx) {
        if (this.alive) {
            ctx.drawImage(images.bird, this.x, this.y, this.width, this.height);
        }
    }

    update(pipes, genome) {
        if (!this.alive) {
            return;
        }

        genome.score++;

        // Gravity
        this.vel += 0.5;
        if (this.vel > 7) {
            this.vel = 7;
        }
        if (this.y < 800 - this.height) {
            this.y += this.vel;
        } else {
            this.on_ground = true;
            this.alive = false;
        }

        if (this.vel === 0) {
            this.flap = false;
        }

        // Think
        const closest = this.get_closest_pipe(pipes);
        const inputs = this.get_inputs(closest);
        const output = genome.activate(inputs);

        // Flap
        if (output > 0.5 && !this.flap && this.y > 0 && this.alive) {
            this.flap = true;
            this.vel = -7;
        }

        // Check for collisions
        if (this.collidesWith(closest) || this.on_ground) {
            this.alive = false;
            genome.score -= 10;
        }
    }

    get_closest_pipe(pipes) {
        let closest = null;
        let closestD = Infinity;
        for (let i = 0; i < pipes.length; i++) {
            let d = pipes[i].x + pipes[i].width - this.x;
            if (d > 0 && d < closestD) {
                closestD = d;
                closest = pipes[i];
            }
        }
        return closest;
    }

    get_inputs(pipe) {
        if (!pipe) {
            return [
                this.y / 800,
                0.5,
                0.5,
                0.5
            ];
        }
        return [
            this.y / 800,
            pipe.x / 600,
            pipe.top / 800,
            pipe.bottom / 800
        ];
    }

    collidesWith(pipe) {
        if (!pipe) {
            return false;
        }
        if (this.x < pipe.x + pipe.width &&
            this.x + this.width > pipe.x &&
            (this.y < pipe.top || this.y + this.height > pipe.bottom)) {
            return true;
        }
        return false;
    }

    passes(pipe) {
        if (!pipe) {
            return false;
        }
        if (this.x > pipe.x + pipe.width && !pipe.passed) {
            pipe.passed = true;
            return true;
        }
        return false;
    }
}
