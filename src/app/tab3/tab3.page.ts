import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false
})
export class Tab3Page {

  moradia: number = 0;
  alimentacao: number = 0;
  transporte: number = 0;
  lazer: number = 0;

  renda: number = 3000;

  despesas: number[] = [];

  total: number = 0;

  constructor(private alertController: AlertController) {}

  async calcularDespesas() {

    this.despesas = [
      this.moradia,
      this.alimentacao,
      this.transporte,
      this.lazer
    ];

    this.total = 0;

    this.despesas.forEach(valor => {
      this.total += valor;
    });

    if(this.total > this.renda){

      const alert = await this.alertController.create({
        header: 'Gastos Altos',
        message: 'Suas despesas estão maiores que sua renda.',
        buttons: ['OK']
      });

      await alert.present();
    }

  }

}