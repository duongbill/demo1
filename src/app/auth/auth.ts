import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { langVi } from '../lang_vi';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {
  lang = langVi;
  isLogin = signal(true);
  
  // Login form
  loginEmail = '';
  loginPassword = '';
  
  // Register form
  registerName = '';
  registerEmail = '';
  registerPassword = '';
  registerConfirmPassword = '';
  
  // Error/Success messages
  message = '';
  messageType = ''; // 'error' or 'success'
  
  constructor(private router: Router) {}
  
  toggleMode() {
    this.isLogin.update(val => !val);
    this.resetForm();
  }
  
  resetForm() {
    this.loginEmail = '';
    this.loginPassword = '';
    this.registerName = '';
    this.registerEmail = '';
    this.registerPassword = '';
    this.registerConfirmPassword = '';
    this.message = '';
  }
  
  onLogin() {
    if (!this.loginEmail || !this.loginPassword) {
      this.message = this.lang.auth.errors.emptyFields;
      this.messageType = 'error';
      return;
    }
    
    if (!this.isValidEmail(this.loginEmail)) {
      this.message = this.lang.auth.errors.invalidEmail;
      this.messageType = 'error';
      return;
    }
    
    this.message = this.lang.auth.success.loginSuccess;
    this.messageType = 'success';
    
    // Chuyển về trang chính sau 1.5 giây
    setTimeout(() => {
      this.router.navigate(['/']);
    }, 1500);
  }
  
  onRegister() {
    if (!this.registerName || !this.registerEmail || !this.registerPassword || !this.registerConfirmPassword) {
      this.message = this.lang.auth.errors.emptyFields;
      this.messageType = 'error';
      return;
    }
    
    if (!this.isValidEmail(this.registerEmail)) {
      this.message = this.lang.auth.errors.invalidEmail;
      this.messageType = 'error';
      return;
    }
    
    if (this.registerPassword.length < 6) {
      this.message = this.lang.auth.errors.passwordTooShort;
      this.messageType = 'error';
      return;
    }
    
    if (this.registerPassword !== this.registerConfirmPassword) {
      this.message = this.lang.auth.errors.passwordMismatch;
      this.messageType = 'error';
      return;
    }
    
    this.message = this.lang.auth.success.registerSuccess;
    this.messageType = 'success';
    
    // Sau 1.5 giây, chuyển sang login mode
    setTimeout(() => {
      this.isLogin.set(true);
      this.resetForm();
      this.message = '';
    }, 1500);
  }
  
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
