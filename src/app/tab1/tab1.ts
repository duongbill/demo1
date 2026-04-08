import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { langVi } from '../lang_vi';
import { 
  ButtonComponent, 
  CardComponent, 
  AlertComponent, 
  InputComponent 
} from '../shared/components';

@Component({
  selector: 'app-tab1',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, AlertComponent, InputComponent],
  templateUrl: './tab1.html',
  styleUrl: './tab1.css'
})
export class Tab1 {
  lang = langVi;
  userName = signal('');
  email = signal('');
  showAlert = signal(false);
  alertMessage = signal('This is a demo alert!');
}

