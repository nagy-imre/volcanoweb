import { Component, inject } from '@angular/core';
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

  ngOnInit() {
    this.getResearchers();
  }

  getResearchers() {
    return this.api.getResearchers().subscribe({
      next: (result: any) => {
        console.log(result)
        this.researchers = result.data;
      },
      error: (err: any) => {
        console.error(err)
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
