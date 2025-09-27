import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HolidaysRoutingModule } from './holidays-routing.module';

import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from '../app-routing.module';
import {AppComponent} from '../app.component';

import {HolidaysTableComponent} from './components/holidays-table/holidays-table.component';
import {MatTableModule} from '@angular/material/table';
import {MatCardModule} from '@angular/material/card';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatIconModule} from '@angular/material/icon';
import {HttpClient, HttpClientModule} from '@angular/common/http';


@NgModule({
  declarations: [

  ],
  imports: [
    CommonModule,
    HolidaysRoutingModule,
    MatTableModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatPaginatorModule,
    MatIconModule,
    HttpClientModule,
    BrowserAnimationsModule,
    BrowserModule,
    HolidaysTableComponent,
  ]
})
export class HolidaysModule {
  constructor(){
    console.log("Entrando a HolidaysModule");
  }
}
