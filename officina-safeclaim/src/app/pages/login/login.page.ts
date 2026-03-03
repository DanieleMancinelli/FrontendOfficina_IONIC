import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { lockClosed, person } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  isLoading = false;

  constructor(private toastCtrl: ToastController, private navCtrl: NavController) {
    // Registrazione esplicita delle icone
    addIcons({ lockClosed, person });
  }

  async doLogin(user: any, pass: any) {
    const username = String(user || '');
    const password = String(pass || '');

    if (!username || !password) {
      const toast = await this.toastCtrl.create({ message: 'Inserisci username e password', duration: 2000, color: 'danger', position: 'top' });
      toast.present();
      return;
    }

    this.isLoading = true;
    setTimeout(async () => {
      if (username === 'officina' && password === 'demo') {
        const toast = await this.toastCtrl.create({ message: 'Accesso effettuato con successo!', duration: 2000, color: 'success', position: 'top' });
        toast.present();
        this.navCtrl.navigateRoot('/dashboard');
      } else {
        const toast = await this.toastCtrl.create({ message: 'Credenziali non valide', duration: 2000, color: 'danger', position: 'top' });
        toast.present();
      }
      this.isLoading = false;
    }, 1000);
  }
}
