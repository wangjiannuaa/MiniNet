import { Service,inject }from '@angular/core';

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

export type animationend =  "DONE" | "GONE" ;
export type animationproceeding = "DOING" | "GOING" ;
export type animationspace= " " | "\t";




@Service()
export class Aspectofanimation {
    endofclause: animationend = "DONE";
    spaceofclause: animationspace = " " ;
    proceedingofclause: animationproceeding = "DOING";

    constructor(){/*tools set*/
    }
    precommand():void{
	
    }
    timerstart():void{}
    timerstop():void{}
    command():void{}
    postcommand():void{}

    
}
