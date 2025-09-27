import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {HolidaysTableComponent} from './components/holidays-table/holidays-table.component';

const routes: Routes = [
  { path: '', component: HolidaysTableComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HolidaysRoutingModule { }
