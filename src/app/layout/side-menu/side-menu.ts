import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.css'
})
export class SideMenuComponent {
  menuItems: MenuItem[] = [
    {
      label: 'Trang chủ',
      icon: '🏠',
      route: ''
    },
    {
      label: 'Tab 1',
      icon: '📄',
      route: '/tab1'
    },
    {
      label: 'Tab 2',
      icon: '📋',
      route: '/tab2'
    },
    {
      label: 'Tab 3',
      icon: '📊',
      route: '/tab3'
    },
    {
      label: 'Đăng nhập',
      icon: '🔑',
      route: '/auth'
    }
  ];
}
