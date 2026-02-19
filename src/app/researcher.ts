// 
// File: researcher.ts
// Author: Nagy Imre
// Copyright: 2026, Nagy Imre
// Group: II-E
// Date: 2026-02-19
// Github: https://github.com/nagy-imre
// Licenc: GNU GPL
// 

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ResearcherService {
  protected readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:8000/api/researchers';

  getResearchers() {
    return this.http.get(this.url);
  }

  addResearchers (researcher: any) {
    return this.http.post(this.url, researcher);
  }
}
