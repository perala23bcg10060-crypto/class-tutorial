ig.module(
    'game.entities.player'
)
.requires(
    'impact.entity'
)
.defines(function(){

EntityPlayer = ig.Entity.extend({
    size: { x: 16, y: 16 },
    vel: { x: 0, y: 0 },
    speed: 100,

    update: function() {

        // Left / right movement
        if (ig.input.state('left')) {
            this.vel.x = -this.speed;
        } 
        else if (ig.input.state('right')) {
            this.vel.x = this.speed;
        } 
        else {
            this.vel.x = 0;
        }

        this.parent();
    }
});
});
