import { Component } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { IAtor } from '../model/IAtor';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {

  listaAtores: IAtor[] = [
    {
      nome: 'Tom Holland',
      nascimento: '01/06/1996',
      nacionalidade: 'Britânico',
      classificacao: 9,
      foto: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/2qhIDp44cAqP2clOgt2afQI07X8.jpg',
      filmes: ['Homem-Aranha', 'Uncharted', 'Vingadores'],
      pagina: '/tom-holland',
      favorito: false
    },
    {
      nome: 'Robert Downey Jr.',
      nascimento: '04/04/1965',
      nacionalidade: 'Americano',
      classificacao: 10,
      foto: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg',
      filmes: ['Homem de Ferro', 'Vingadores', 'Sherlock Holmes'],
      pagina: '/robert-downey-jr',
      favorito: false
    },
    {
      nome: 'Zendaya',
      nascimento: '01/09/1996',
      nacionalidade: 'Americana',
      classificacao: 9,
      foto: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/r3A7ev7QkjOGocVn3kQrJ0eOouk.jpg',
      filmes: ['Homem-Aranha', 'Duna', 'O Rei do Show'],
      pagina: '/zendaya',
      favorito: false
    }
  ];

  constructor(
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  exibirAtor(ator: IAtor) {
    const navigationExtras: NavigationExtras = {
      state: {
        paraAtor: ator
      }
    };

    this.router.navigate(['ator-detalhe'], navigationExtras);
  }

  async exibirAlertaFavorito(ator: IAtor) {
    const alert = await this.alertController.create({
      header: 'Meus Favoritos',
      message: 'Deseja realmente favoritar o ator?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            ator.favorito = false;
          }
        },
        {
          text: 'Sim, favoritar',
          handler: () => {
            ator.favorito = true;
            this.apresentarToast();
          }
        }
      ]
    });

    await alert.present();
  }

  async apresentarToast() {
    const toast = await this.toastController.create({
      message: 'Ator adicionado aos favoritos...',
      duration: 2000,
      color: 'success'
    });

    await toast.present();
  }

}