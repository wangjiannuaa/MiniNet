import { Component,signal } from '@angular/core';
import { Boxinlife } from '../../boxinlife.com';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule} from '@angular/material/card';
import { MatProgressSpinnerModule} from '@angular/material/progress-spinner';

type ProgressSpinnerMode = 'determinate' | 'indeterminate';
@Component({
    imports: [MatIconModule,MatButtonModule,MatCardModule,MatProgressSpinnerModule],
  selector: 'bw-media-player',
  styleUrl: './media-player.component.scss',
  templateUrl: './media-player.component.html',
})
export class MediaPlayerComponent extends Boxinlife {
    mode = signal<ProgressSpinnerMode>('determinate');
    value = signal(50);
    
    constructor(){
	super("MediaPlayer");
    }
    isplaying:boolean=false;  isplayed:boolean=false;
    currentTime =0;
    duration =0;
    understa = 0;
    underend = 0;
    playback= false;
    segmentsrc=`assets/video.MOV#t=${this.understa},${this.underend}`;
    src=`assets/video.MOV`;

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

    TimeUpdate(){
	this.value.set(100*this.currentTime/this.duration);
    }
    jumpplay(video:HTMLVideoElement){
	video.currentTime=this.understa;
	
    }
    manualseeked(event:Event){
	this.understa=(event.target as HTMLVideoElement).currentTime;
	
    }
    autoseeking(video:HTMLVideoElement):void{

	const buf=video.buffered;
	const numofrange=buf.length;
	if(numofrange == 1){
	    if(buf.start(0) == 0 && buf.end(0) == video.duration){
	    }}}
    
}
