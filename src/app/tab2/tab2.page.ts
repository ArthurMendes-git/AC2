import { Component } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ISerie } from '../model/ISerie';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {

  listaSeries: ISerie[] = [
    {
      nome: 'Stranger Things',
      lancamento: '15/07/2016',
      temporadas: '4 temporadas',
      classificacao: 9,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg',
      generos: ['Drama', 'Fantasia', 'Terror'],
      pagina: '/stranger-things',
      favorito: false
    },
    {
      nome: 'The Last of Us',
      lancamento: '15/01/2023',
      temporadas: '1 temporada',
      classificacao: 9,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg',
      generos: ['Drama', 'Ação', 'Aventura'],
      pagina: '/the-last-of-us',
      favorito: false
    },
    {
      nome: 'Loki',
      lancamento: '09/06/2021',
      temporadas: '2 temporadas',
      classificacao: 8,
      cartaz: 'https://www.themoviedb.org/t/p/w600_and_h900_bestv2/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg',
      generos: ['Ficção Científica', 'Fantasia', 'Aventura'],
      pagina: '/loki',
      favorito: false
    }
  ];

  constructor(
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  exibirSerie(serie: ISerie) {
    const navigationExtras: NavigationExtras = {
      state: {
        paraSerie: serie
      }
    };

    this.router.navigate(['serie-detalhe'], navigationExtras);
  }

  async exibirAlertaFavorito(serie: ISerie) {
    const alert = await this.alertController.create({
      header: 'Meus Favoritos',
      message: 'Deseja realmente favoritar a série?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => {
            serie.favorito = false;
          }
        },
        {
          text: 'Sim, favoritar',
          handler: () => {
            serie.favorito = true;
            this.apresentarToast();
          }
        }
      ]
    });

    await alert.present();
  }

  async apresentarToast() {
    const toast = await this.toastController.create({
      message: 'Série adicionada aos favoritos...',
      duration: 2000,
      color: 'success'
    });

    await toast.present();
  }

}