import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { langVi } from '../lang_vi';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  lang = langVi;
  protected readonly title = signal(this.lang.headers.home);
  isLoggedIn = signal(false);
  userName = signal(this.lang.user.defaultName);

  login() {
    this.isLoggedIn.set(true);
    this.userName.set(this.lang.user.defaultUserName);
  }

  logout() {
    this.isLoggedIn.set(false);
    this.userName.set(this.lang.user.defaultName);
  }
}
