import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  homeOutline, archiveOutline, searchOutline, bookOutline,
  arrowBack, arrowForward, checkmark, checkmarkCircle, star, starOutline, heart, heartOutline,
  add, remove, close, closeCircleOutline, pencil, trashOutline, warningOutline,
  notificationsOutline, timeOutline, calendarOutline, chevronForward, chevronDown,
  cameraOutline, reorderTwoOutline, folderOpenOutline, bookmarkOutline, openOutline,
  alertCircleOutline, cartOutline, pieChartOutline, mailOutline, personOutline,
  logoGoogle, sadOutline, logOutOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    // Registramos aquí todos los iconos para que cualquier página pueda usarlos
    addIcons({
      homeOutline, archiveOutline, searchOutline, bookOutline,
      arrowBack, arrowForward, checkmark, checkmarkCircle, star, starOutline, heart, heartOutline,
      add, remove, close, closeCircleOutline, pencil, trashOutline, warningOutline,
      notificationsOutline, timeOutline, calendarOutline, chevronForward, chevronDown,
      cameraOutline, reorderTwoOutline, folderOpenOutline, bookmarkOutline, openOutline,
      alertCircleOutline, cartOutline, pieChartOutline, mailOutline, personOutline,
      logoGoogle, sadOutline, logOutOutline,
    });
  }
}
