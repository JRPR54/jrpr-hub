import Phaser from 'phaser';
import { LobbyScene, TradingScene } from './room.js';

class BootScene extends Phaser.Scene {
  constructor() {
    super('boot');
  }

  preload() {
    const base = import.meta.env.BASE_URL;
    this.load.image('tiles', `${base}tiles/jrpr-tiles.png`);
    this.load.tilemapTiledJSON('lobby', `${base}maps/lobby.tmj`);
    this.load.tilemapTiledJSON('trading', `${base}maps/trading.tmj`);
    this.load.on('loaderror', (file) => {
      const hud = this.registry.get('hud');
      hud?.flash(`No se pudo cargar ${file.key}.`);
    });
  }

  create() {
    this.scene.start('lobby');
  }
}

export function createGame(parent, ctx) {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    backgroundColor: '#0B1A33',
    banner: false,
    audio: { noAudio: true },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
      width: Math.max(parent.clientWidth, 320),
      height: Math.max(parent.clientHeight, 320),
    },
    render: {
      antialias: true,
      pixelArt: false,
      powerPreference: 'high-performance',
    },
    scene: [BootScene, LobbyScene, TradingScene],
    callbacks: {
      preBoot(game) {
        game.registry.set('profile', ctx.profile);
        game.registry.set('realtime', ctx.realtime);
        game.registry.set('hud', ctx.hud);
        game.registry.set('hub', ctx.hub);
      },
    },
  });
}
