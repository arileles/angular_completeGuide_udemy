import { Component } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

const randomNumber = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [],
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  selectUser = DUMMY_USERS[randomNumber];

  get imagePath() {
    return 'assets/users/' + this.selectUser.avatar;
  }

  onSelectUser() {
    return console.log('Clicked!');
  }
}
