import { Injectable } from '@angular/core';
import { Observable, of as ObservableOf, firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';


@Injectable()
export class LauncherService<something> {
    constructor(private http:HttpClient){}
//  async observeLauncherTest():Observable<any>{
    //    return firstValueFrom(this.http.get<any>('/api/selftest/syntax',{observe:"body",responseType:"json"}));}
    async observeLauncher(url:string):Promise<something> {
     return await firstValueFrom(this.http.get<something>(url,{observe:"body",responseType:"json"}));}
  
}
