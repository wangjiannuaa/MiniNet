import { Component,Input,inject,Host,ElementRef } from '@angular/core';
import { Widgetinline } from '../widgetinline.com';
import { Aspectofanimation } from '../aspectofanimation.llm';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { SimpleChanges} from '@angular/core';
import { LauncherService } from '../self-test-on-launch/launcher-service.service';
import {  SportsEquation } from '../genericsofclient.inf';

@Component({
  selector: 'bw-neuron',
  standalone: true,
  styleUrl: './neuron.component.scss',
    templateUrl: './neuron.component.html',
    imports:[MatIconModule,MatButtonModule],
    providers:[LauncherService,Aspectofanimation],}
)
export class NeuronComponent extends Widgetinline{/*作为交互接口slave组件，称为useragent，一方面与master服务aspect咨询，一方面提供服务点于user*//*master对slave是顶层向下设计*/
    private host=inject(ElementRef<HTMLDivElement>);
    public aanimation = inject(Aspectofanimation);
    infocusing:boolean=false;
    @Input() buffercontent!:string;/*由更新事件负责更新HTML*/
    key!:string;
    lines:number=0;
    chars:number=0;
    placeholdertext!:string;
        sportsequation!:Promise<SportsEquation>;
    urlbase:string="/api/animation/syntaxtree";
    constructor(private launcherservice:LauncherService<SportsEquation>){super("Neuron");}
    override ngOnInit():void{
	//this.aanimation.precommand();
		this.sportsequation =  this.launcherservice.observeLauncher(this.urlbase);
    }
    override ngAfterContentInit():void{

	
    }
    hurry(event:Event):void{/*before all ng Events*/
    
	this.sportsequation.then(data => {this.placeholdertext = data.example;}).catch(error =>{console.error(error);});
	    
		if(this.placeholdertext ==undefined) return;
	this.buffercontent=this.placeholdertext;
    }

    override ngAfterViewInit():void{

    }

    setfocus(focusstate:boolean):void{
	this.infocusing=focusstate;
    }
    override ngOnChanges(changes: SimpleChanges){
	console.log("changes:",this.buffercontent);

    }
    KeydownHandler(event:Event){
	this.key=(event as any).key;
    }

    KeydownEnterHandler(event:Event){
	let programtext=(event.target as any).innerText;
    }
    KeydownShiftEnterHandler(event:Event){
	event.preventDefault();
    }
    InputHandler(event:Event){
	console.log(event.target);/*compiling slave from master interpreter*/
	

	
	
    }
    
}////embeded fragment code片段，由事件驱动repository
