import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';

const API = location.hostname === 'localhost'
  ? 'http://localhost:3000/api'
  : 'https://mini-siem-backend.vercel.app/api';

@Injectable({ providedIn: 'root' })
export class APIs {

  constructor(private http: HttpClient) {}
  // Many simple functions where we get stuff from the server and or change them
  getToken() {
    return localStorage.getItem('token');
  }
  // Checks if logged in, used in app component to check when we can change the page
  isLoggedIn() {
    return this.getToken() != null;
  }
  // logout call, removes local storage item "token"
  logout() {
    localStorage.removeItem('token');
  }
  // used with every reguest to the server except log in to set the headers to the token for the session
  options() {
    const headers = new HttpHeaders({ Authorization: 'Bearer ' + this.getToken() });
    return { headers: headers };
  }
  // login call reguest token for specific credentials
  login(email: string, password: string) {
    return this.http.post<{ token: string }>(API + '/login', { email, password })
      .pipe(tap(res => localStorage.setItem('token', res.token)));
  }
  //
  getEvents() {
    return this.http.get<any[]>(API + '/events', this.options());
  }

  getAlerts() {
    return this.http.get<any[]>(API + '/alerts', this.options());
  }

  getRules() {
    return this.http.get<any[]>(API + '/rules', this.options());
  }

  getBlocklist() {
    return this.http.get<any[]>(API + '/blocklist', this.options());
  }

  changeRule(id: number, enabled: boolean) {
    return this.http.patch(API + '/rules/' + id, { enabled: enabled }, this.options());
  }

  changeAlert(id: number, status: string) {
    return this.http.patch(API + '/alerts/' + id, { status: status }, this.options());
  }

  blockIp(ip: string) {
    return this.http.post(API + '/blocklist', { ip_address: ip }, this.options());
  }

  unblockIp(id: number) {
    return this.http.delete(API + '/blocklist/' + id, this.options());
  
  }
  // register call
  register(email: string, password: string) {
    return this.http.post<{ token: string }>(API + '/register', { email, password })
      .pipe(tap(res => localStorage.setItem('token', res.token)));
  }
}