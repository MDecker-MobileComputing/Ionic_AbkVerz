import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  protected readonly appPages = [
    { title: 'Home'      , url: '/home'           , icon: 'home'        },
    { title: 'Hinzufügen', url: '/hinzufuegen'    , icon: 'add'         },
    { title: 'Liste'     , url: '/liste'          , icon: 'list'        },
    { title: 'Löschen'   , url: '/loeschbedeutung', icon: 'trash'       },
    { title: 'Hilfe'     , url: '/hilfe'          , icon: 'help-circle' }
  ];
}
