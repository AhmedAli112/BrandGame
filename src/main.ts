import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { ScenarioSelectScene } from './scenes/ScenarioSelectScene';
import { GreenhouseScene } from './scenes/GreenhouseScene';
import { CustomerRootsScene } from './scenes/CustomerRootsScene';
import { ProofShieldScene } from './scenes/ProofShieldScene';
import { ResultScene } from './scenes/ResultScene';

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'app',
  width: 1280,
  height: 720,
  backgroundColor: '#02070f',
  scene: [BootScene, ScenarioSelectScene, GreenhouseScene, CustomerRootsScene, ProofShieldScene, ResultScene]
});
