import { Component,Input,inject,Host,ElementRef,Renderer2 } from '@angular/core';
import { Widgetinline } from '../widgetinline.com';
import { Aspectofanimation,animationend,animationspace,animationtokens,animationalphabet,animationspacedesigned} from '../aspectofanimation.llm';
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
    public ananimation = inject(Aspectofanimation);
    infocusing:boolean=false;
    @Input() buffercontent!:string;/*innerText,由更新事件负责更新HTML*/
    key!:string;
    lines:number=0;
    chars:number=0;
    placeholdertext!:string;
        sportsequation!:Promise<SportsEquation>;
    urlbase:string="/api/animation/syntaxtree";
   
    
    constructor(private launcherservice:LauncherService<SportsEquation>,renderer2:Renderer2){super("Neuron");}
    override ngOnInit():void{
	//this.ananimation.precommand();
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
    edit(event:Event){
	this.buffercontent="";/*相当于setInput*/
    }/*CMM5 procedure management i.e. compiling level*/


    /*-> CMM1 feature catelog engineering，以太坊startpoint ->   2-4 neuron engineering（widget，page及pagegroup）  -> CMM5: devops script(数量最多最终用户的活动) engineering(评价rank云计算，director)  */
    steponeagreed:boolean=true;
    currenttoken:string="";

   
    stepone(event:Event):void{
	if( animationspace.includes( ((event as InputEvent).data) as string ) ) {
	    this.steptwoagreed=true;
	    
	 }else if(animationalphabet.test(((event as InputEvent).data) as string)){
	     this.currenttoken=this.currenttoken+(event as InputEvent).data;
	     this.steptwoagreed=false;
	 }
	// else {
	//     console.error("undefined key",(event as InputEvent).data);
	//     this.steponeagreed=false;
	// }
    }
    steptwoagreed:boolean=false;/*relationship */
    currentclause:string="";
    clauses!:string[];
    steptwo(event:Event):void{
	// if(Aspectofanimation.animationend == this.currenttoken )
	// {
	//     this.clauses.push(`<B>+this.currentclause+</B>+<em>+this.currenttoken+</em>`);
	//  this.stepthreeagreed =true;
	// }
	// else if(Aspectofanimation.animationtokens  ==  this.currenttoken ){
	//     this.currentclause =this.currentclause+Aspectofanimation.animationspacedesigned+this.currenttoken;
	// }
	// else {
	//     console.error("undefined feature",this.currenttoken);
	//     this.steptwoagreed=false;
	// }
    }
    stepthreeagreed:boolean=false;
    stepthree(event:Event):void{}
    stepfouragreed:boolean=false;
    stepfour(event:Event):void{}
    stepfiveagreed:boolean=false;
    stepfive(event:Event):void{}
    InputHandler(event:Event){
	console.log(event.target);/*compiling slave from master interpreter*/
	if(this.steponeagreed)this.stepone(event);else{this.steponerecoverhint(event);return};
	if(this.steptwoagreed)this.steptwo(event);else{return};
	if(this.stepthreeagreed)this.stepthree(event);else{return};
	if(this.stepfouragreed)this.stepfour(event);else{return};
	if(this.stepfiveagreed)this.stepfive(event);else{return};

	this.buffercontent=this.clauses.join();
    }
    steponerecoverhint(event:Event):void{
	alert((event as InputEvent).data);
    }
}////embeded fragment code片段，由事件驱动repository
