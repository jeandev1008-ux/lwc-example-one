import { LightningElement } from 'lwc';

export default class MethodCaller extends LightningElement {
    video = 'https://www.w3schools.com/tags/movie.mp4';

    message;

    handlePlay() {
        const videoPlayer = this.template.querySelector('c-video-player');

        if (videoPlayer) {
            videoPlayer.play();
            this.message = 'El video se está reproduciendo.';
        }
    }

    handlePause() {
        const videoPlayer = this.template.querySelector('c-video-player');

        if (videoPlayer) {
            videoPlayer.pause();
            this.message = 'El video está pausado.';
        }
    }

    handleCheckStatus() {
        const videoPlayer = this.template.querySelector('c-video-player');

        if (videoPlayer) {
            this.message = videoPlayer.isPlaying
                ? 'El video está reproduciéndose.'
                : 'El video no está reproduciéndose.';
        }
    }
}