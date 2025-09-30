import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterSemestre',
  standalone: false
})
export class FilterSemestrePipe implements PipeTransform {

    transform(notes: any[], semestre?: number) {
        if (!semestre) return notes;
        return notes?.filter(n => n.semestre === semestre) ?? [];
    }


}
