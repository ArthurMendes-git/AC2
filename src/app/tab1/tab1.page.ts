import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false
})
export class Tab1Page {

  valorEmprestimo: number = 0;
  taxaJuros: number = 0;
  meses: number = 0;
  parcela: number = 0;

  constructor(private alertController: AlertController) {}

  async calcularEmprestimo() {

    let i = (this.taxaJuros / 100) / 12;

    this.parcela =
      (this.valorEmprestimo * i) /
      (1 - Math.pow(1 + i, -this.meses));

    if(this.taxaJuros > 20){

      const alert = await this.alertController.create({
        header: 'Atenção',
        message: 'Taxa de juros considerada alta.',
        buttons: ['OK']
      });

      await alert.present();
    }

  }

}