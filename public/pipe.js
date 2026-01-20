
class Pipe {
    constructor() {
        this.x = 600;
        this.width = 52;
        this.gap = 200;
        this.top = Math.random() * (400 - this.gap);
        this.bottom = this.top + this.gap;
        this.speed = 3;
        this.passed = false;
    }

    draw(ctx) {
        ctx.drawImage(images.pipe_top, this.x, this.top - images.pipe_top.height);
        ctx.drawImage(images.pipe_bottom, this.x, this.bottom);
    }

    update() {
        this.x -= this.speed;
    }

    isOffscreen() {
        return this.x < -this.width;
    }
}
