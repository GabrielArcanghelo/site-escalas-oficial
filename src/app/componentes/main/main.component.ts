import { Component } from '@angular/core';
import { GoogleSheetService } from '../../servicos/google-sheet.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
})
export class MainComponent {
  tabelaSom: any[][] = [];
  tabelaTransmissao: any[][] = [];
  tabelaProjecao: any[][] = [];

  constructor(private sheet: GoogleSheetService) {}

  // Links para as tabelas
  async ngOnInit() {
    this.tabelaSom = await this.sheet.loadSheet(
      'https://docs.google.com/spreadsheets/d/e/2PACX-1vTnEkYyn-4cKXjdLQyrqUcXK72NwaKka3Jo93JeZsWgpQD6YK8yNHnAOJLd34SCZLyAsY5T_ExbtCcl/pub?gid=0&single=true&output=csv'
    );

    this.tabelaTransmissao = await this.sheet.loadSheet(
      'https://docs.google.com/spreadsheets/d/e/2PACX-1vTnEkYyn-4cKXjdLQyrqUcXK72NwaKka3Jo93JeZsWgpQD6YK8yNHnAOJLd34SCZLyAsY5T_ExbtCcl/pub?gid=1358102918&single=true&output=csv'
    );

    this.tabelaProjecao = await this.sheet.loadSheet(
      'https://docs.google.com/spreadsheets/d/e/2PACX-1vTnEkYyn-4cKXjdLQyrqUcXK72NwaKka3Jo93JeZsWgpQD6YK8yNHnAOJLd34SCZLyAsY5T_ExbtCcl/pub?gid=1053852003&single=true&output=csv'
    );
  }
}
