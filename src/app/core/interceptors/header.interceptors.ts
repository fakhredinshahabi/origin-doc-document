import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenService } from '../services/tokens/token-service';
import { BASE_API_URL } from '../base-api-url.token';

export const headerInterceptors:HttpInterceptorFn=(req,next)=>{
  const base_url_api=inject(BASE_API_URL);
  const token=inject(TokenService).getAccessToken()
  if (!token()||!req.url.includes(base_url_api)) return next(req)
  const newReq=req.clone({setHeaders:{Authorization: `Bearer ${token()}`}})
  return next(newReq)

}
