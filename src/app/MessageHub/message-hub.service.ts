import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessageHub {
    private http=inject(HttpClient);
    postMessage(url:string, message:any):Observable<any>{
	return this.http.patch<any>(url,message,{observe:"response",responseType:"json"});
    }
    
}
