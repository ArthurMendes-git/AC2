import { Component } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { IFilme } from '../model/IFilme';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  listaFilmes: IFilme[] = [
    {
      nome: 'Mortal Kombat',
      lancamento: '15/04/2021',
      duracao: '110min',
      classificacao: 6,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/yxQPPvVyR50LReDxhjlYLbnfnuY.jpg',
      generos: ['Ação', 'Fantasia', 'Aventura'],
      pagina: '/mortal-kombat',
      favorito: false
    },
    {
      nome: 'Vingadores: Ultimato',
      lancamento: '25/04/2019',
      duracao: '181min',
      classificacao: 9,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/q6725aR8Zs4IwGMXzZT8aC8lh41.jpg',
      generos: ['Aventura', 'Ficção Científica', 'Ação'],
      pagina: '/vingadores',
      favorito: false
    },
    {
      nome: 'Homem-Aranha: Sem Volta Para Casa',
      lancamento: '16/12/2021',
      duracao: '148min',
      classificacao: 9,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/8qBccgSj0Ru9Odm1Mjv82cxDr7l.jpg',
      generos: ['Ação', 'Aventura', 'Ficção Científica'],
      pagina: '/homem-aranha',
      favorito: false
    },
    {
      nome: 'Pantera Negra',
      lancamento: '15/02/2018',
      duracao: '134min',
      classificacao: 8,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/wLx65gtGVnUFCxceHWGszcruCZj.jpg',
      generos: ['Ação', 'Aventura', 'Ficção Científica'],
      pagina: '/pantera-negra',
      favorito: false
    },
    {
      nome: 'Doutor Estranho',
      lancamento: '03/11/2016',
      duracao: '115min',
      classificacao: 7,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/iM1hlVGZ5Qwn3gO6ewTszY7OrLY.jpg',
      generos: ['Ação', 'Aventura', 'Fantasia'],
      pagina: '/doutor-estranho',
      favorito: false
    }
  ];

  constructor(
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  exibirFilme(filme: IFilme) {
    const navigationExtras: NavigationExtras = {
      state: {
        paraFilme: filme
      }
    };

    this.router.navigate(['filme-detalhe'], navigationExtras);
  }

  async exibirAlertaFavorito(filme: IFilme) {
    const alert = await this.alertController.create({
      header: 'Meus Favoritos',
      message: 'Deseja realmente favoritar o filme?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            filme.favorito = false;
          }
        },
        {
          text: 'Sim, favoritar',
          handler: () => {
            filme.favorito = true;
            this.apresentarToast();
          }
        }
      ]
    });

    await alert.present();
  }

  async apresentarToast() {
    const toast = await this.toastController.create({
      message: 'Filme adicionado aos favoritos...',
      duration: 2000,
      color: 'success'
    });

    await toast.present();
  }

}  