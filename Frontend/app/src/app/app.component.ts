import { Component } from '@angular/core';
import { APIs } from './calls';
import { Login } from './login';
import { Dashboard } from './dashboard';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Login, Dashboard],
  template: `
    @if (api.isLoggedIn()) {
      <app-dashboard />
    } @else {
      <app-login />
    }
  `
})
export class AppComponent {
  constructor(public api: APIs) {}
}