import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { WorkshopService } from '../../services/workshop';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class DashboardPage {
  public workshopService = inject(WorkshopService);
  private router = inject(Router);

  searchTerm = signal('');
  statusFilter = signal('Tutti');

  // Adesso filtra SOLO per targa
  filteredPratiche = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const filter = this.statusFilter();
    
    return this.workshopService.pratiche().filter(p => {
      const matchTarga = p.targa.toLowerCase().includes(term);
      const matchStatus = filter === 'Tutti' || p.stato === filter;
      return matchTarga && matchStatus;
    });
  });

  getBadgeColor(stato: string) {
    const colors: any = {
      'Accettazione': 'medium',
      'Smontaggio': 'warning',
      'Preventivazione': 'tertiary',
      'Riparazione': 'primary',
      'Consegna': 'success',
      'Annullata': 'danger'
    };
    return colors[stato] || 'light';
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
