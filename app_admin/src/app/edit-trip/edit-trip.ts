// src/app/edit-trip/edit-trip.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  editForm!: FormGroup;
  submitted = false;
  message = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {
    // 1. Initialize empty form FIRST so template doesn't crash
    this.editForm = this.formBuilder.group({
      _id: [],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    // 2. Fetch the trip code from localStorage
    let tripCode = localStorage.getItem('tripCode');
    if (!tripCode) {
      alert("Something went wrong, couldn't find tripCode!");
      this.router.navigate(['']);
      return;
    }

    // 3. Load trip details and patch form values
    this.tripDataService.getTrip(tripCode).subscribe({
      next: (data: any) => {
        const trip = Array.isArray(data) ? data[0] : data;

        // Format the date string to yyyy-MM-dd for <input type="date">
        if (trip && trip.start) {
          trip.start = new Date(trip.start).toISOString().slice(0, 10);
        }

        this.editForm.patchValue(trip);
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.editForm.valid) {
      this.tripDataService.updateTrip(this.editForm.value).subscribe({
        next: (data: any) => {
          this.router.navigate(['']);
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      });
    }
  }
}