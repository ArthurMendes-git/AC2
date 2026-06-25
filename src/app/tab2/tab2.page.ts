import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false
})
export class Tab2Page {

  valorInicial: number = 0;
  taxaRetorno: number = 0;
  anos: number = 0;
  montante: number = 0;

  constructor(private alertController: AlertController) {}

  async calcularInvestimento() {

    this.montante =
      this.valorInicial *
      Math.pow(
        1 + (this.taxaRetorno / 100),
        this.anos
      );

    if(this.taxaRetorno > 15){

      const alert = await this.alertController.create({
        header: 'Atenção',
        message: 'Retorno muito alto pode indicar risco.',
        buttons: ['OK']
      });

      await alert.present();
    }

  }

}