import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRadioGroup, IonList, IonLabel,IonRadio, IonItem, IonButton } from '@ionic/angular/standalone';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-status',
  templateUrl: './status.page.html',
  styleUrls: ['./status.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonRadioGroup, IonList, IonLabel,IonRadio, IonItem, IonButton]
})
export class StatusPage implements OnInit {
  status:string="";
  constructor(private storage: Storage) { }
  
  // Run whenever the button is clicked
  async saveStatus() {
    console.log("Button Clicked " + this.status) 
    await this.storage.create(); // will crash if no await
    await this.storage.set("myStatus", this.status);
  }
  // Run whenever the app is open
  async ionViewWillEnter() {
    await this.storage.create();
    this.status = await this.storage.get('myStatus');
  }
  ngOnInit() {
  }

}
