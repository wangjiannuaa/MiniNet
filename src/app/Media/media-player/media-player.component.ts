import { Component } from '@angular/core';
import { Boxinlife } from '../../boxinlife.com';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
@Component({
    imports: [MatIconModule,MatButtonModule],
  selector: 'bw-media-player',
  styleUrl: './media-player.component.scss',
  templateUrl: './media-player.component.html',
})
export class MediaPlayerComponent extends Boxinlife {
    constructor(){
	super("MediaPlayer");
    }
    isplaying:boolean=false;  isplayed:boolean=false;
    currentTime =0;
    duration =0;

    stop(video:HTMLVideoElement):void{
	if(!video.controls){
	    video.pause();
	    video.currentTime =0;
	}
    }
    playorpause(video:HTMLVideoElement):void{
	if(!video.controls){
	 //   this.isplaying=!this.isplaying;
	    if(this.isplaying) {video.pause();}
	    else{ video.play();}
	}
    }
    volume():void{}
    seeking():void{}
}
