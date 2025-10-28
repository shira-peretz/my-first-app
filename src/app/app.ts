import { Component, signal ,} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header  } from './header/header';
import { user} from './user/user';

@Component({
  selector: 'app-root',
 imports: [RouterOutlet,Header,user],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-first-app');
}
