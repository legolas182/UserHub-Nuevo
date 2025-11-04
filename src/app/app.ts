import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent } from './components/user-list/user-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UserListComponent],
  template: '<app-user-list></app-user-list>',
})
export class AppComponent {
  title = 'UserHub';
}

export const App = AppComponent;