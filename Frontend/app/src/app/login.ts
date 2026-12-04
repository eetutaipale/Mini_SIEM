import { Component } from '@angular/core';
import { APIs } from './calls';

@Component({
  selector: 'app-login',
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
export class LoginComponent {
  error = '';

  constructor(private api: APIs) {}

  submit(email: string, password: string) {
    this.api.login(email, password).subscribe({
      next: () => this.error = '',
      error: () => this.error = 'Wrong email or password'
    });
  }

  register(email: string, password: string) {
    this.api.register(email, password).subscribe({
      next: () => this.error = '',
      error: () => this.error = 'Email already in use'
    });
  }
}