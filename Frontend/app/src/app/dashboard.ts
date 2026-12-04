import { Component } from '@angular/core';
import { APIs } from './calls';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="login">
      <h2>Mini-SIEM login</h2>
      <input #email placeholder="Email">
      <input #password type="password" placeholder="Password">
      <button (click)="submit(email.value, password.value)">Log in</button>
      <button (click)="register(email.value, password.value)">Register</button>
      <p class="error">{{ error }}</p>
    </div>
  `,
  styles: `
    .login { width: 300px; margin: 80px auto; text-align: center; }
    input { display: block; width: 100%; margin: 8px 0; padding: 8px; }
    button { margin: 4px; }
    .error { color: red; }
  `
})
export class DashboardComponent {
  events: any[] = [];
  alerts: any[] = [];
  rules: any[] = [];
  blocklist: any[] = [];

  constructor(private api: APIs) {}

  Call_load_all() {
    this.loadAll();
  }

  loadAll() {
    this.api.getEvents().subscribe(data => this.events = data);
    this.api.getAlerts().subscribe(data => this.alerts = data);
    this.api.getRules().subscribe(data => this.rules = data);
    this.api.getBlocklist().subscribe(data => this.blocklist = data);
  }

  toggleRule(rule: any) {
    this.api.changeRule(rule.id, !rule.enabled).subscribe(() => this.loadAll());
  }

  setStatus(alert: any, status: string) {
    this.api.changeAlert(alert.id, status).subscribe(() => this.loadAll());
  }

  addIp(ip: string) {
    this.api.blockIp(ip).subscribe(() => this.loadAll());
  }

  removeIp(id: number) {
    this.api.unblockIp(id).subscribe(() => this.loadAll());
  }

  logout() {
    this.api.logout();
  }
}