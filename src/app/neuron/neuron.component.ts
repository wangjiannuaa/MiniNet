import { Component,Input,inject,Host,ElementRef,Renderer2,ViewContainerRef,ViewChild,ComponentRef } from '@angular/core';
import { Widgetinline } from '../widgetinline.com';
import { Aspectofanimation,animationexpectingend,animationenter,animationexpectingcommand,animationend,animationwhitespace,animationtokens,animationalphabet,animationdesignedspace} from '../aspectofanimation.llm';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { SimpleChanges} from '@angular/core';
import { LauncherService } from '../self-test-on-launch/launcher-service.service';
import { SportsEquation } from '../genericsofclient.inf';
import { ExecutionEnvStackComponent } from '../execution-env/execution-env.stack';
import { filter,Subscription} from 'rxjs';
import { Overlay,OverlayModule,OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
@Component({
  selector: 'bw-neuron',
  standalone: true,
  styleUrl: './neuron.component.scss',
    templateUrl: './neuron.component.html',
    imports:[MatIconModule,MatButtonModule],
    providers:[LauncherService,Aspectofanimation],}/*provision injection*/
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
    private overlay= inject(Overlay);
    private viewContainerRef=inject(ViewContainerRef);
    private overlayRef?: OverlayRef;
        private subscriptions = new Subscription();
    @ViewChild('exeenv',{read:ViewContainerRef}) containerref!:ViewContainerRef;
    
    ExeEnvComponentref!:ComponentRef<ExecutionEnvStackComponent>;
    constructor(private launcherservice:LauncherService<SportsEquation>,renderer2:Renderer2){super("Neuron");}
    override ngOnInit():void{
	//this.ananimation.precommand();
		this.sportsequation =  this.launcherservice.observeLauncher(this.urlbase);
    }

    hurry(event:Event):void{/*before all ng Events*/
    
	this.sportsequation.then(data => {this.placeholdertext = data.example;}).catch(error =>{console.error(error);});
	    
		if(this.placeholdertext ==undefined) return;
	this.buffercontent=this.placeholdertext;
    }

    override ngAfterViewChecked():void{
    	console.log("ngAfterViewChecked:",this.buffercontent);
    }

    setfocus(focusstate:boolean):void{
	this.infocusing=focusstate;
    }

    KeydownHandler(event:Event){
		if(!this.steponeagreed) event.preventDefault();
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

    undostepone(event:Event):void{
	
	// let nbc=this.host.nativeElement.innerHTML.substring(0,this.host.nativeElement.innerHTML.length-2);
	// this.host.nativeElement.innerHTML=nbc;
	if((event as InputEvent).inputType == "deleteContentBackward" && (event as InputEvent).isTrusted == true){
	    this.steponeagreed=true;
	    this.steponeback=false;
	}
    }
    undosteptwo(event:Event):void{
	
    }
    
        resetstepone(){
	this.steponeagreed=true;
    }
    resetallstep(){
	this.steponeagreed=true;
	this.steptwoagreed=false;
	this.currenttoken="";
	this.currentclause="";
	this.clauses=[];
	this.buffercontent="";
    }/*override avoiding topdown resulttin composite overload*/
    /*different flags have inheritance*/
    steponecommandagreed=true;
    stepone(event:Event):void{
	if( this.steponecommandagreed && animationexpectingcommand(this.currenttoken).includes((event as InputEvent).data as string)){
	 if( animationwhitespace.includes( ((event as InputEvent).data) as string )) {
	     this.steptwoagreed=true;
	     this.steponecommandagreed=false;
	 }else if((event as InputEvent).data? animationalphabet.test(((event as InputEvent).data) as string ):false){
	     this.currenttoken=this.currenttoken+(event as InputEvent).data;}
	    else{this.steponeagreed =false;}
	}else if(animationexpectingend(this.currenttoken).includes((event as InputEvent).data as string)){
	    if((event as InputEvent).data? animationalphabet.test(((event as InputEvent).data) as string ):false){
		if(this.currenttoken == " ") { this.currenttoken=(event as InputEvent).data as string;}
	        else {this.currenttoken=this.currenttoken+(event as InputEvent).data as string;}

			    if(animationenter == this.currenttoken){
		this.steponeagreed=false;
		this.steptwoagreed=true;
		this.steponecommandagreed=true;
	    }
	    }
	    else { this.undostepone(event);
		}
	}else{
	    this.undostepone(event);
	}
    }
 
    steptwoagreed:boolean=false;/*relationship */
    currentclause:string="";
    clauses!:string[];
    steptwo(event:Event):void{
	
	if(animationend.includes(this.currenttoken) )
	{
	    this.buffercontent=`<p><B>${this.currentclause}</B> <em>${this.currenttoken}</em></p>`;
	    this.clauses.push(this.buffercontent);
	     this.stepthreeagreed =true;
	}
	else if(animationtokens.includes(this.currenttoken) ){
	    this.currentclause =this.currentclause?(this.currentclause+animationdesignedspace+this.currenttoken):(this.currenttoken+animationdesignedspace);
	    this.buffercontent=`<p><B>${this.currentclause}</B></p>`;
	    this.currenttoken=" ";/*reiterate*/
	    this.steptwoagreed=false;
	    
	}
	else {this.steptwoagreed = false;}// clause error
    }
    stepthreeagreed:boolean=false;
    stepthree(event:Event):void{}
    stepfouragreed:boolean=false;
    stepfour(event:Event):void{}
    stepfiveagreed:boolean=false;
    stepfive(event:Event):void{}

    steponeback=false;
    InputHandler(event:Event){


	console.log(event.target);/*compiling slave from master interpreter*/
	if(this.steponeagreed){this.stepone(event);}
	if(this.steptwoagreed){this.steptwo(event);}
	if(this.stepthreeagreed){this.stepthree(event);this.buffercontent=this.clauses.join();}else{return};
	if(this.stepfouragreed){this.stepfour(event);}else{return};
	if(this.stepfiveagreed){this.stepfive(event);}else{return};
    }
    // override ngOnChanges(changes:SimpleChanges){
    // 	if(changes["buffercontent"].currentValue){
    // 	    this.setCaretPosition();
	
    // 	}
    // }
    setCaretPosition(){
	const editableDiv=this.host.nativeElement.querySelector('.neuroneditor');
	editableDiv.focus();
	const selection = window.getSelection();
	const range= document.createRange();

	range.selectNodeContents(editableDiv);
//	range.setEnd(editableDiv.lastChild,editableDiv.lastChild.length);
//	range.collapse(true);/*start==end*/
	range.collapse(false);
	selection?.removeAllRanges();
	selection?.addRange(range);
    }
    computer(event:Event){/*morphsvg*/
	if(this.overlayRef) return;

	const ref= this.overlay.create({
	    hasBackdrop:true,
	    backdropClass: 'cdk-overlay-transparent-backdrop',
	    positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
	    scrollStrategy:this.overlay.scrollStrategies.noop(),
	});
	this.overlayRef=ref;
	this.ExeEnvComponentref=ref.attach(new ComponentPortal(ExecutionEnvStackComponent,this.viewContainerRef));
//	this.presidentComponentref.instance.eventemitter.subscribe((value:string)=> {this.PresidentoutEvent(value);});
//	this.presidentComponentref.setInput('measure',this.measureforsignoutcomp);
	this.subscriptions.add(ref.backdropClick().subscribe(()=>this.close()));
	this.subscriptions.add(ref.keydownEvents().pipe(filter(event => event.key === 'Escape')).subscribe(()=> this.close()));
    }
    save(event:Event){}
    load(event:Event){}
    help(event:Event){}

        close():void{
	this.subscriptions.unsubscribe();
	this.subscriptions = new Subscription();
	this.overlayRef?.dispose();
	this.overlayRef = undefined;
	}
    override    ngOnDestroy():void{
	this.close();
    }
}////embeded fragment code片段，由事件驱动repository
