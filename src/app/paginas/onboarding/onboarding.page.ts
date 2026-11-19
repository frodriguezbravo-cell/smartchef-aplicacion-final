import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonIcon, IonCard } from '@ionic/angular';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss'],
  imports: [IonContent, IonButton, IonIcon, IonCard, RouterLink],
})
export class OnboardingPage {
  paso = 1;                                    // 1 = Añade tus ingredientes · 2 = Despensa e Historial
}
