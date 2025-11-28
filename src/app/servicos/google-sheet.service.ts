import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GoogleSheetService {
  constructor() {}

  // Carregamento do Sheet a Partir da Url
  async loadSheet(sheetUrl: string): Promise<any[][]> {
    const response = await fetch(sheetUrl);

    if (!response.ok) {
      throw new Error('Erro ao carregar Google Sheets: ' + response.statusText);
    }

    const text = await response.text();

    // Cada linha vira um array separado
    const rows = text
      .trim()
      .split('\n')
      .map(
        (line) => line.split(',') // divide colunas por vírgula
      );

    return rows;
  }
}
