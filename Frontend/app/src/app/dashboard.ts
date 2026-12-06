import { Component } from '@angular/core';
import { APIs } from './calls';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="page">
      <h2>Mini-SIEM dashboard</h2>
      <button (click)="logout()">Log out</button>

      <h3>Alerts</h3>
      <table>
        <tr><th>Severity</th><th>Source IP</th><th>Summary</th><th>Status</th><th></th></tr>
        @for (a of alerts; track a.id) {
          <tr>
            <td>{{ a.severity }}</td>
            <td>{{ a.source_ip }}</td>
            <td>{{ a.summary }}</td>
            <td>{{ a.status }}</td>
            <td>
              <button (click)="setStatus(a, 'acknowledged')">Ack</button>
              <button (click)="setStatus(a, 'closed')">Close</button>
            </td>
          </tr>
        }
      </table>

      <h3>Rules</h3>
      <table>
        <tr><th>Name</th><th>Severity</th><th>Enabled</th><th></th></tr>
        @for (r of rules; track r.id) {
          <tr>
            <td>{{ r.name }}</td>
            <td>{{ r.severity }}</td>
            <td>{{ r.enabled ? 'yes' : 'no' }}</td>
            <td><button (click)="toggleRule(r)">{{ r.enabled ? 'Disable' : 'Enable' }}</button></td>
          </tr>
        }
      </table>

      <h3>Blocked IPs</h3>
      <input #ip placeholder="e.g. 203.0.113.7">
      <button (click)="addIp(ip.value)">Block</button>
      <table>
        <tr><th>IP address</th><th></th></tr>
        @for (b of blocklist; track b.id) {
          <tr>
            <td>{{ b.ip_address }}</td>
            <td><button (click)="removeIp(b.id)">Unblock</button></td>
          </tr>
        }
      </table>

      <h3>Events</h3>
      <table>
         <tr><th>Time</th><th>Source IP</th><th>Method</th><th>Path</th><th>Status</th><th>Type</th></tr>
        @for (e of events; track e.id) {
          <tr>
            <td>{{ e.occurred_at }}</td>
            <td>{{ e.source_ip }}</td>
            <td>{{ e.method }}</td>
            <td>{{ e.path }}</td>
            <td>{{ e.status_code }}</td>
            <td>{{ e.event_type }}</td>
          </tr>
        }
      </table>
    </div>
  `,
  styles: `
    .page { width: 900px; margin: 20px auto; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    th, td { text-align: left; padding: 4px; border-bottom: 1px solid #ddd; }
  `
})
export class Dashboard {
  events: any[] = [];
  alerts: any[] = [];
  rules: any[] = [];
  blocklist: any[] = [];

  constructor(private api: APIs) {
  }

  ngOnInit() {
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