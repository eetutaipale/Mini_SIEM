import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';

const API = 'http://localhost:3000/test';

@Injectable({ providedIn: 'root' })
export class APIs {

  constructor(private http: HttpClient) {}

  getToken() {
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    return this.getToken() != null;
  }

  logout() {
    localStorage.removeItem('token');
  }

  options() {
    const headers = new HttpHeaders({ Authorization: 'Bearer ' + this.getToken() });
    return { headers: headers };
  }

  login(email: string, password: string) {
    return this.http.post<{ token: string }>(API + '/login', { email, password })
      .pipe(tap(res => localStorage.setItem('token', res.token)));
  }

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
  register(email: string, password: string) {
    return this.http.post<{ token: string }>(API + '/register', { email, password })
      .pipe(tap(res => localStorage.setItem('token', res.token)));
  }
}