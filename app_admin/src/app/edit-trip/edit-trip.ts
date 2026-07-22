import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  editForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {
    const tripCode = localStorage.getItem('tripCode');

    if (!tripCode) {
      alert("No trip code found!");
      this.router.navigate(['/trips']);
      return;
    }

    this.editForm = this.formBuilder.group({
      _id: [''],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripData.getTrip(tripCode)
      .subscribe({
        next: (data: any) => {
          const trip: Trip = Array.isArray(data) ? data[0] : data;

          if (trip) {
            // Explicitly type formattedStart as string
            let formattedStart: string = '';
            if (trip.start) {
              formattedStart = new Date(trip.start).toISOString().split('T')[0];
            }

            this.editForm.patchValue({
              _id: trip._id,
              code: trip.code,
              name: trip.name,
              length: trip.length,
              start: formattedStart,
              resort: trip.resort,
              perPerson: trip.perPerson,
              image: trip.image,
              description: trip.description
            });
          }
        },
        error: (error: any) => {
          console.log('Error fetching trip details:', error);
        }
      });
  }

  public onSubmit(): void {
    if (this.editForm.valid) {
      this.tripData.updateTrip(this.editForm.value)
        .subscribe({
          next: () => {
            this.router.navigate(['/trips']);
          },
          error: (error: any) => {
            console.log('Error updating trip:', error);
          }
        });
    }
  }
}