import { Component, Input } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  @Input({}) name?: string;
  @Input({}) id?: string;
  @Input({}) avatar?: string;
  //Assim que o Angular define o valor de id, automaticamente o setter é chamado.
}
