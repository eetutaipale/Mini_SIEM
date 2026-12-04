import { Component } from '@angular/core';
import { APIs } from './calls';
import { LoginComponent } from './login';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginComponent],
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