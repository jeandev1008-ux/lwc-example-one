import { LightningElement, api } from 'lwc';

export default class VideoPlayer extends LightningElement {
    @api videoUrl;

    get isPlayingText() {
        return this.isPlaying ? 'Sí' : 'No';
    }

    @api
    get isPlaying() {
        const player = this.template.querySelector('video');
        return player !== null && player.paused === false;
    }

    @api
    play() {
        const player = this.template.querySelector('video');

        if (player) {
            player.play();
        }
    }

    @api
    pause() {
        const player = this.template.querySelector('video');

        if (player) {
            player.pause();
        }
    }
}