import { Injectable } from '@angular/core';
import { Observable, of as ObservableOf, firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { SportsEquation } from '../genericsofclient.inf';
@Injectable()
export class LauncherService {
    constructor(private http:HttpClient){}
//  async observeLauncherTest():Observable<any>{
    //    return firstValueFrom(this.http.get<any>('/api/selftest/syntax',{observe:"body",responseType:"json"}));}
    async observeLauncherTest():Promise<any> {
     return await firstValueFrom(this.http.get<any>('/api/selftest/syntax',{observe:"response",responseType:"json"}));}
        async observeLauncherAnimation():Promise<any> {
     return await firstValueFrom(this.http.get<any>('/api/animation/syntax',{observe:"response",responseType:"json"}));}
}
