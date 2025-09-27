import { Component } from '@angular/core';
import {MatToolbar} from '@angular/material/toolbar';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  imports: [
    MatToolbar
  ],
  styleUrls: ['./toolbar.component.css']
})
export class ToolbarComponent { }
