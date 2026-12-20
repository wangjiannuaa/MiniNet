import { LauncherService } from './self-test-on-launch/launcher-service.service';
import {  SportsEquation } from './genericsofclient.inf';

export enum ABCDE{
    A="A",
    B="B",
    C="C",
    D="D",
    E="E",/*environment*/
    }
export enum abcde{
    a="a",
    b="b",
    c="c",
    d="d",
    e="e",/*environment professor*/
    }
export enum xyzt{
        x="x",
    y="y",
    z="z",/*z-order*/
    t="t",
}
export enum ouvw{
        o="o",
    u="u",
    v="v",
    w="w",/*altitude*/
}

export class Aspectofanimation {
    sportsequation!:Promise<SportsEquation>;
    urlstring:string='/api/animation/syntax';
    constructor(private sportsequationservice: LauncherService<SportsEquation>){
    }
    precommand():void{
	this.sportsequation =  this.sportsequationservice.observeLauncher(this.urlstring);
    }
    

}
