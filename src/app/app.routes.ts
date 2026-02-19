// 
// File: app.routes.ts
// Author: Nagy Imre
// Copyright: 2026, Nagy Imre
// Group: II-E
// Date: 2026-02-19
// Github: https://github.com/nagy-imre
// Licenc: GNU GPL
// 

import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Researcher } from './components/researcher/researcher';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'about', component: About },
    { path: 'researchers', component: Researcher }
];
