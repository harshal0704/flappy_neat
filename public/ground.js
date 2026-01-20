
class Ground {
    constructor() {
        this.x = 0;
        this.y = 750;
        this.width = 600;
        this.height = 50;
        this.speed = 3;
    }

    draw(ctx) {
        ctx.drawImage(images.ground, this.x, this.y, this.width, this.height);
        ctx.drawImage(images.ground, this.x + this.width, this.y, this.width, this.height);
    }

    update() {
        this.x -= this.speed;
        if (this.x < -this.width) {
            this.x = 0;
        }
    }
}
