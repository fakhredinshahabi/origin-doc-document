import { Injectable, signal } from '@angular/core';

@Injectable({providedIn: 'root'})
export class TokenService {
  private readonly _accessToken=signal<string|null>(null)
  readonly accessToken=this._accessToken.asReadonly()
  private readonly _refreshToken=signal<string|null>(null)
  readonly refreshToken= this._refreshToken.asReadonly()

  setToken(accessToken:string,refreshToken:string){
    this._accessToken.set(accessToken);
    this._refreshToken.set(refreshToken)
    // localStorage.setItem("accessToken",accessToken);
    // localStorage.setItem("refreshToken",refreshToken);
  }
  setAccessToken(accessToken:string){
    this._accessToken.set(accessToken);
  }
  setRefreshToken(refreshToken:string){
    this._refreshToken.set(refreshToken);
  }
  clearTokens(){
    this._refreshToken.set(null)
    this._accessToken.set(null)
  }
  clearRefreshToken(){
    this._refreshToken.set(null)
  }
  clearAccessToken(){
    this._accessToken.set(null)
  }
getAccessToken(){
    // return localStorage.getItem("accessToken");
  return this.accessToken
}
getRefreshToken(){
    // return localStorage.getItem("refreshToken");
  return this._refreshToken
}
hasToken(){
      return !!this.accessToken()
}

}
