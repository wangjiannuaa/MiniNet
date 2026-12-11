import { Injectable,inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class MessageHub {/*不同的端口的不同服务可以并行，同一端口的不同服务只能串行，同一服务的不同客户路径需要不同配置*/
    private http = inject(HttpClient);
    postComments(url: string, message: any):Observable<any>{
	const httpHeaders = new HttpHeaders({'Content-Type':'application/json'});
	return this.http.post<any>(url,message,{headers:httpHeaders,observe:"response",responseType:"json"});
    }
}
