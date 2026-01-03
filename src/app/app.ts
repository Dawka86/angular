import { Component, signal } from '@angular/core';

import { HeaderComponent } from "./header/header.component";

@Component({
  selector: 'app-root',
  imports: [HeaderComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('my-app-angular');
}
