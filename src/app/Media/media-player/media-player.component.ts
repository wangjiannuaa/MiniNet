import { Component,signal,Renderer2,inject,Host,ElementRef } from '@angular/core';
import { Boxinlife } from '../../boxinlife.com';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule} from '@angular/material/card';
import { MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatTooltipModule} from '@angular/material/tooltip';


type ProgressSpinnerMode = 'determinate' | 'indeterminate';
@Component({
    imports: [MatIconModule,MatButtonModule,MatCardModule,MatProgressSpinnerModule,MatTooltipModule],
  selector: 'bw-media-player',
  styleUrl: './media-player.component.scss',
  templateUrl: './media-player.component.html',
})
export class MediaPlayerComponent extends Boxinlife {
    mode = signal<ProgressSpinnerMode>('determinate');
    value = signal(50);
    private host=inject(ElementRef<HTMLElement>);
    
    vtt=`WEBVTT 
00:00:01.000 --> 00:00:10.500
Hello, welcome to the video.
00:00:04.000 --> 00:00:06.00
This is the next subtitle.
`;

    isplayVTT:boolean =false;
    //
    toggleplayVTT(video:HTMLVideoElement)
    {

	
	if(this.isplayVTT !=true){
	    this.isplayVTT=true;

    const blob = new Blob([this.vtt], {type:'text/vtt'});
    const vttUrl = URL.createObjectURL(blob);
	   
	    const track = this.renderer2.createElement('track');
	    track.kind = 'subtitles';
            track.label = 'English';
            track.srclang = 'en';
            track.src= vttUrl;
            track.default =true;
	    video.append(track);
	}else{
	    this.isplayVTT=false;
	    // URL.revokeObjectURL(vttUrl);
	    video.querySelector('track')?.remove();
	}}

    override  ngAfterViewInit():void{
const	video=this.host.nativeElement.querySelector('video');
	video.addEventListener("enterpictureinpicture",(event:any)=>{
		    const pipwindow= event.pictureInPictureWindow;

				 pipwindow.addEventListener("resize",this.onPipWindowResize);		
	});
	video.addEventListener("leavepictureinpicture",(event: any)=>{
		    const pipwindow= event.pictureInPictureWindow;
		    pipwindow.removeEventListener("resize",this.onPipWindowResize);
	});
    }
    override ngOnInit():void{
	const	video=this.host.nativeElement.querySelector('video');
	this.src=this.videos[0];
	video.load();
    }
	
    
    constructor(private renderer2:Renderer2){
	super("MediaPlayer");
    }
    onPipWindowResize(event:Event){
	console.log("",event.target);

    }    
    async togglepip(video:HTMLVideoElement):Promise<void>{
	if(!document.pictureInPictureElement && video.disablePictureInPicture){console.warn('browser not support pip');return;}
	try{
	    if(document.pictureInPictureElement === video){
		await document.exitPictureInPicture();
	    }else {
		await video.requestPictureInPicture();
	    }
	}catch (error){
	    console.error('pip changeover error',error);
	}
    }


    isplaying:boolean=false;  isplayed:boolean=false;
    currentTime =0;
    duration =0;
    understa = 0;
    underend = 0;
    playback= false;
    isplaycycle =false;
    segmentsrc=`assets/video.MOV#t=${this.understa},${this.underend}`;
    src!:string;
    private videos = ["assets/video1.MOV","assets/video2.MOV","assets/video3.MOV"];
    private index=1;
    playnext(video:HTMLVideoElement){

	if(this.isplaycycle){this.index++;
	if(this.index >=this.videos.length) {this.index=0;}
	
	video.src=this.videos[this.index];
	video.load();
	    video.play();
	}
    }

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
    playcycle(video:HTMLVideoElement,flag:boolean):void{
	this.isplaycycle = flag;

	video.loop= !flag;
	
	const buf=video.buffered;
	const numofrange=buf.length;
	if(numofrange == 1){
	    if(buf.start(0) == 0 && buf.end(0) == video.duration){
		console.log("buffer0:",buf.end(0));
	    }}}
}
