import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { langVi } from '../lang_vi';

@Component({
  selector: 'app-tab2',
  imports: [RouterLink],
  templateUrl: './tab2.html',
  styleUrl: './tab2.css'
})
export class Tab2 {
  lang = langVi;
}
