// 
// File: researcher.ts
// Author: Nagy Imre
// Copyright: 2026, Nagy Imre
// Group: II-E
// Date: 2026-02-19
// Github: https://github.com/nagy-imre
// Licenc: GNU GPL
// 

import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ResearcherService } from '../../researcher';


@Component({
  selector: 'app-researcher',
  imports: [ReactiveFormsModule],
  templateUrl: './researcher.html',
  styleUrl: './researcher.scss',
})
export class Researcher {
  protected readonly api = inject(ResearcherService);
  protected readonly builder = inject(FormBuilder);

  protected researchers: any;
  protected showModal = false;
  protected researcherForm = this.builder.group({
    full_name: '',
    affiliation: '',
    experience_years: '',
    specialization: '',
  });

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    console.log('Komponens init');
    this.getResearchers();
  }

  getResearchers() {
    this.api.getResearchers().subscribe({
      next: (result: any) => {
        console.log('Result jött', result)
        this.researchers = result.data;
        console.log('Kutatók betöltve', this.researchers)
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Betöltési hiba',err)
      }
    });
  }

  startShowModal() {
    this.showModal = true;
  }

  startCloseModal() {
    this.showModal = false;
  }

  startSave() {
    console.log("Mentés folyamatban")
    console.log(this.researcherForm.value)

    this.api.addResearchers(this.researcherForm.value).subscribe({
      next: (result: any) => {
        console.log(result)
        this.getResearchers();
        this.startCloseModal();
      },
      error: (err: any) => {
        console.error(err)
      }
    });
  }

  }
