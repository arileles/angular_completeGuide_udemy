import { DUMMY_USERS } from './dummy-users';
import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { TasksComponent } from './task/tasks.component';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, TasksComponent, NgFor, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
})
export class App {
  users = DUMMY_USERS;
  idSelecionado?: string;

  get selectedUser() {
    return this.users.find((user) => user.id === this.idSelecionado)!;
  }
  //pode usar um setter no @Input() para que, assim que o ID for definido, ele atualize o idDummy automaticamente

  eventoRecebidoFilho(id: string) {
    this.idSelecionado = id;
  }
}
