import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'new-task',
  imports: [],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  @Output() cancelaAdd = new EventEmitter;

  onCancel() {
    this.cancelaAdd.emit();
  }
}
