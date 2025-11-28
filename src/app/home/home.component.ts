import { Component } from '@angular/core';
import { NavComponent } from '../componentes/nav/nav.component';
import { MainComponent } from '../componentes/main/main.component';
import { FooterComponent } from '../componentes/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [NavComponent, MainComponent, FooterComponent],
})
export class HomeComponent {
  scrollTo(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
