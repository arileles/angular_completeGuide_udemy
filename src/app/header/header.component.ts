import { Component } from "@angular/core";

@Component({
  selector: 'app-header', //como o componente será chamado no HTML
  standalone: true,
  templateUrl: './header.component.html', //o caminho do arquivo HTML
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {}
