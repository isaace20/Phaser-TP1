// URL to explain PHASER scene: https://rexrainbow.github.io/phaser3-rex-notes/docs/site/scene/

export default class HelloWorldScene extends Phaser.Scene {
  constructor() {
    super("hello-world");
  }

  preload() {
    this.load.image("sky", "./public/assets/space3.png");
  }

  create() {
    this.add.image(400, 300, "sky");

    this.score = 0;
    this.timeLeft = 30;
    this.gameOver = false;

    this.scoreText = this.add.text(20, 20, "Score: 0");
    this.timerText = this.add.text(650, 20, "Time: 30");

    // JUGADOR
    this.player = this.add.circle(400, 500, 40, 0x00ff00);
    this.physics.add.existing(this.player);

    this.player.body.setCollideWorldBounds(true);

    // PLATAFORMAS
    this.platforms = this.physics.add.staticGroup();

    this.platforms.create(400, 580).setDisplaySize(800, 40).refreshBody();
    this.platforms.create(200, 430).setDisplaySize(200, 20).refreshBody();
    this.platforms.create(600, 330).setDisplaySize(200, 20).refreshBody();
    this.platforms.create(400, 220).setDisplaySize(200, 20).refreshBody();

    this.physics.add.collider(this.player, this.platforms);

    // OBJETOS
    this.shapes = this.physics.add.group();

    this.physics.add.collider(
      this.shapes,
      this.platforms,
      this.shapeBounce,
      null,
      this
    );

    this.physics.add.overlap(
      this.player,
      this.shapes,
      this.collectShape,
      null,
      this
    );

    // CONTROLES
    this.cursors = this.input.keyboard.createCursorKeys();

    this.keys = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });

    // SPAWN CADA 0.5s
    this.time.addEvent({
      delay: 500,
      callback: this.spawnShape,
      callbackScope: this,
      loop: true
    });

    // TIMER
    this.time.addEvent({
      delay: 1000,
      callback: () => {
        if (this.gameOver) return;

        this.timeLeft--;
        this.timerText.setText("Time: " + this.timeLeft);

        // PIERDE
        if (this.timeLeft <= 0) {
          alert("PERDISTE");
          this.scene.restart();
        }
      },
      loop: true
    });
  }

  spawnShape() {
  const x = Phaser.Math.Between(50, 750);
  const type = Phaser.Math.Between(1, 5);

  let shape;

  switch (type) {
    case 1:
      shape = this.add.rectangle(x, 0, 50, 50, 0xff0000);
      break;

    case 2:
      shape = this.add.circle(x, 0, 25, 0x00ffff);
      break;

    case 3:
      shape = this.add.triangle(
        x, 0,
        0, 50,
        25, 0,
        50, 50,
        0xffff00
      );
      break;

    case 4:
      shape = this.add.polygon(
        x,
        0,
        [25,0,50,12,50,38,25,50,0,38,0,12],
        0xff00ff
      );
      break;

    case 5:
      shape = this.add.circle(x, 0, 25, 0x000000);
      break;
  }

  this.physics.add.existing(shape);

  // BODY REAL
  shape.body.setSize(50, 50);

  shape.body.setBounce(1);
  shape.body.setCollideWorldBounds(false);
  shape.body.setGravityY(300);
  shape.body.setVelocityY(150);

  shape.hp = 20;

  shape.points = type === 5 ? -20 : 20;

  this.shapes.add(shape);
}

spawnShape() {
  const x = Phaser.Math.Between(50, 750);
  const type = Phaser.Math.Between(1, 5);

  let shape;

  switch (type) {
    case 1:
      shape = this.add.rectangle(x, 0, 50, 50, 0xff0000);
      break;

    case 2:
      shape = this.add.circle(x, 0, 25, 0x00ffff);
      break;

    case 3:
      shape = this.add.triangle(
        x, 0,
        0, 50,
        25, 0,
        50, 50,
        0xffff00
      );
      break;

    case 4:
      shape = this.add.polygon(
        x,
        0,
        [25,0,50,12,50,38,25,50,0,38,0,12],
        0xff00ff
      );
      break;

    case 5:
      shape = this.add.circle(x, 0, 25, 0x000000);
      break;
  }

  this.physics.add.existing(shape);

  // BODY REAL
  shape.body.setSize(50, 50);

  shape.body.setBounce(1);
  shape.body.setCollideWorldBounds(false);
  shape.body.setGravityY(300);
  shape.body.setVelocityY(150);

  shape.hp = 20;

  shape.points = type === 5 ? -20 : 20;

  this.shapes.add(shape);
}

  update() {
    if (this.cursors.left.isDown || this.keys.left.isDown) {
      this.player.body.setVelocityX(-250);
    }
    else if (this.cursors.right.isDown || this.keys.right.isDown) {
      this.player.body.setVelocityX(250);
    }
    else {
      this.player.body.setVelocityX(0);
    }

    if (
      (this.cursors.up.isDown || this.keys.up.isDown) &&
      this.player.body.blocked.down
    ) {
      this.player.body.setVelocityY(-350);
    }
  }
}