import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

@Component({
  selector: 'app-user',
  imports: [],
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) avatar!: string;
  @Input({ required: true }) name!: string;
  //@Input() é um decorator usado para receber dados de um componente pai em um componente filho
  //{required: true} indica que é obrigatório o name e avatar

  //avatar = input.required<string>();
  //imagePath = computed(() => {return 'assets/users/' + this.avatar});
  //usando signals ficaria assim

  get imagePath() {
    return 'assets/users/' + this.avatar;
  }
  //usamos get quando queremos criar uma propriedade que depende de algum cálculo ou de outro valor que pode mudar — sem precisar chamar uma função diretamente

  @Output() select = new EventEmitter();
  //usamos @Output() quando um componente filho precisa informar o pai que algo aconteceu.
  enviarParaPai() {
    this.select.emit(this.id);
  }
}
