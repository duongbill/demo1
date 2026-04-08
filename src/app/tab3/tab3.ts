import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { langVi } from '../lang_vi';

@Component({
  selector: 'app-tab3',
  imports: [RouterLink],
  templateUrl: './tab3.html',
  styleUrl: './tab3.css'
})
export class Tab3 {
  lang = langVi;
}
