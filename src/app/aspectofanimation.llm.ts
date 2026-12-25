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

export const   animationwhitespace = [" " , "\t"];
export const   animationenter="done";
export const   animationend = ["done", "doing"];
export const   animationendofpart=["section","sector"];
export const   animationendofwhole=["service","product"];
export const   animationtokens = ["bigworld" , "smallworld" , "walk" , "run", "background"];
export const   animationalphabet  = /[a-zA-Z]/;
export const   animationdesignedspace: string = " ";


export function animationexpectingcommand(partialtoken:string):string[]{
    const expectedset:string[]=[];
    animationtokens.forEach((value) => { if(partialtoken == "")
					 {expectedset.push(value[0]); }
					 else if(value.indexOf(partialtoken)==0)
					 {if(value == partialtoken) {expectedset.push(" ");}
					  else {expectedset.push(value[partialtoken.length]);}
					 }
				       });
    return expectedset;
}
export function animationexpectingend(partialtoken:string):string[]{
       const expectedset:string[]=[];
        animationend.forEach((value)=>{
	if(partialtoken == " "){expectedset.push(value[0]); }
	else if(value.indexOf(partialtoken) ==0){if(value == partialtoken){expectedset.push("\n");}
	 else {expectedset.push(value[partialtoken.length]);}
	}
    });
    return expectedset;
}


@Service()
export class Aspectofanimation {

    constructor(){/*tools set*/
    }
    precommand():void{
	
    }
    timerstart():void{}
    timerstop():void{}
    command():void{}
    postcommand():void{}

    
}
