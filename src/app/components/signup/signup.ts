import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <a routerLink="/" class="logo-link">
          <img src="favicon.svg" alt="Logo" class="auth-logo-img">
          MyPortfolio
        </a>
        <h2>Sign Up</h2>
        <p>Create your account.</p>
        <form class="auth-form">
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" placeholder="Full name" required>
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" placeholder="Email" required>
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" placeholder="Password" required>
          </div>
          <div class="form-group">
            <label for="confirm-password">Confirm</label>
            <input type="password" id="confirm-password" placeholder="Confirm" required>
          </div>
          <button type="submit" class="auth-submit">Sign Up</button>
        </form>
        <p class="auth-footer">
          Have an account? <a routerLink="/login">Login</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: flex-start; /* Lower the box manually */
      min-height: 80vh;
      padding: 100px 20px 40px; /* More top padding to push it down */
      background-color: transparent;
    }
    .auth-card {
      background: #1e1e1e;
      padding: 1.2rem 1.5rem;
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(0,0,0,0.3);
      width: 100%;
      max-width: 340px;
      text-align: center;
      border: 2px solid #3498db;
    }
    .logo-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 1.3rem;
      font-weight: bold;
      color: #3498db;
      text-decoration: none;
      margin-bottom: 0.8rem;
      transition: opacity 0.3s;
    }
    .auth-logo-img {
      width: 25px;
      height: 25px;
      border: 2px solid #3498db;
      border-radius: 50%;
      padding: 2px;
    }
    .logo-link:hover {
      opacity: 0.8;
    }
    h2 {
      margin-bottom: 0.1rem;
      color: #3498db;
      font-size: 1.3rem;
    }
    p {
      color: #e0e0e0;
      margin-bottom: 1rem;
      font-size: 0.85rem;
    }
    .auth-form {
      text-align: left;
    }
    .form-group {
      margin-bottom: 0.7rem;
    }
    label {
      display: block;
      margin-bottom: 0.1rem;
      font-weight: 500;
      color: #ffffff;
      font-size: 0.8rem;
    }
    input {
      width: 100%;
      padding: 8px;
      border: 2px solid #3498db;
      border-radius: 6px;
      font-size: 0.85rem;
      transition: border-color 0.3s;
      box-sizing: border-box;
      background-color: #1e1e1e;
      color: #ffffff;
    }
    input:focus {
      border-color: #ffffff;
      outline: none;
    }
    .auth-submit {
      width: 100%;
      padding: 8px;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 0.95rem;
      font-weight: bold;
      cursor: pointer;
      transition: background 0.3s;
      margin-top: 0.4rem;
    }
    .auth-submit:hover {
      background-color: #2980b9;
    }
    .auth-footer {
      margin-top: 1rem;
      font-size: 0.85rem;
      color: #e0e0e0;
    }
    .auth-footer a {
      color: #3498db;
      text-decoration: none;
      font-weight: 500;
    }
    .auth-footer a:hover {
      text-decoration: underline;
    }
  `]
})
export class SignupComponent {}
