import { Component } from '@angular/core';
import { ToolbarComponent } from './public/components/toolbar/toolbar.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './public/components/footer/footer.component';
import {HolidaysTableComponent} from './holidays/components/holidays-table/holidays-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ToolbarComponent,
    RouterOutlet,
    FooterComponent,
    HolidaysTableComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'mi-proyecto';
}
