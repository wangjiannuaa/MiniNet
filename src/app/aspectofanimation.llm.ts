import { LauncherService } from './self-test-on-launch/launcher-service.service';
import {  SportsEquation } from './genericsofclient.inf';

/*design basis system of seeds(keywords) for coarse matching executable environments such as css/siml*/


/* classical keycontrol*/
export enum ABCDE{/*义勇军*/
    A="A",
    B="B",
    C="C",
    D="D",
    E="E",/*environment*/
    }
export enum abcde{/*进行曲*/
    a="a",
    b="b",
    c="c",
    d="d",
    e="e",/*environment professor*/
    }
export enum xyzt{/*的某个角落*/
        x="x",
    y="y",
    z="z",/*z-order*/
    t="t",
}
export enum ouvw{/*在此世界上的*/
        o="o",
    u="u",
    v="v",
    w="w",/*altitude*/
}

export class Aspectofanimation {
    sportsequation!:Promise<SportsEquation>;
    urlbase:string="/api/animation/syntaxtree";
    constructor(private sportsequationservice: LauncherService<SportsEquation>){/*tools set*/
    }
    precommand():void{
	this.sportsequation =  this.sportsequationservice.observeLauncher(this.urlbase);}
    timerstart():void{}
    timerstop():void{}
    command():void{}
    postcommand():void{}

}
