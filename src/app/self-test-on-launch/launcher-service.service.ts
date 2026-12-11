import { Injectable } from '@angular/core';
import { Observable, of as ObservableOf } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable()
export class LauncherService {
    constructor(private http:HttpClient){}
  observeLauncherTest():Observable<any>{
      return this.http.get<any>('/api/selftest/syntax',{observe:"body",responseType:"json"});}
}
