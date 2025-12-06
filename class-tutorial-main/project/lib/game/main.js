ig.module(
    'game.main'
)
.requires(
    'impact.game',
    'game.entities.player'
)
.defines(function(){

MyGame = ig.Game.extend({
    gravity: 300,

    init: function() {
        // Very simple level: just a player
        this.loadLevel({
            entities: [
                { type: 'EntityPlayer', x: 50, y: 50 }
            ],
            layer: []
        });
    },

    update: function() {
        this.parent();
    },

    draw: function() {
        this.parent();
    }
});

ig.main('#canvas', MyGame, 60, 320, 240, 2);
});
