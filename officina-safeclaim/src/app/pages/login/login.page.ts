import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { OPERATORI } from '../../models/user';
import { addIcons } from 'ionicons';
import { carSportOutline, logInOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LoginPage {
  private router = inject(Router);

  constructor() {
    // Registriamo le icone che usiamo nell'HTML
    addIcons({ carSportOutline, logInOutline });
  }

  doLogin(u: any, p: any) {
    const operatore = OPERATORI.find(o => o.username === u && o.password === p);
    
    if (operatore) {
      localStorage.setItem('currentUser', JSON.stringify(operatore));
      this.router.navigate(['/dashboard']);
    } else {
      alert('Credenziali errate!');
    }
  }
}
