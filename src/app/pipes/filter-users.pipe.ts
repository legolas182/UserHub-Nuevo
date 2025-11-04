import { Pipe, PipeTransform } from '@angular/core';
import { User } from '../models/user.model';

@Pipe({
  name: 'filterUsers',
  standalone: true
})
export class FilterUsersPipe implements PipeTransform {
  transform(users: User[] | null | undefined, searchText: string): User[] {
    if (!users || !Array.isArray(users)) return [];
    if (!searchText || searchText.trim() === '') return users;
    
    const searchLower = searchText.toLowerCase().trim();
    
    return users.filter(user => {
      const cityMatch = user.address?.city?.toLowerCase().includes(searchLower);
      const nameMatch = user.name?.toLowerCase().includes(searchLower);
      return cityMatch || nameMatch;
    });
  }
}

