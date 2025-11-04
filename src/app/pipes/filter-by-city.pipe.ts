import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../models/user.model';

@Pipe({
  name: 'filterByCity',
  standalone: true
})
export class FilterByCityPipe implements PipeTransform {
  transform(users: User[] | null | undefined, city: string): User[] {
    if (!users || !Array.isArray(users)) return [];
    if (!city || city.trim() === '') return users;
    return users.filter(user =>
      user.address?.city?.toLowerCase().includes(city.toLowerCase())
    );
  }
}
