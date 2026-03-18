import { Component } from '@angular/core';
import { Cronometro } from './cronometro/cronometro';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Cronometro],
  template: `<app-cronometro />`
})
export class App {}