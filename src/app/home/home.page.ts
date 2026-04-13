import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonButton, RouterLink],
})
export class HomePage {
  myStatus:string="";
  constructor(private storage:Storage) {} // Dependency Injection

  async ionViewWillEnter() {
     // Wait until the storage is initialized
    await this.storage.create();
    // Fetching the value from storage and store it
    this.myStatus = await this.storage.get('myStatus');
  }
}
