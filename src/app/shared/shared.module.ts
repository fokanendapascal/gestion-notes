import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableComponent } from './components/table/table.component';
import { FilterSemestrePipe } from './pipes/filter-semestre.pipe';
import { AccessDeniedComponent } from './access-denied/access-denied.component';

@NgModule({
  declarations: [
    TableComponent,
    FilterSemestrePipe,
    AccessDeniedComponent
  ],
  imports: [CommonModule],
  exports: [
    TableComponent,
    FilterSemestrePipe,
    AccessDeniedComponent // Export pour pouvoir l’utiliser dans AppRoutingModule
  ]
})
export class SharedModule {}


