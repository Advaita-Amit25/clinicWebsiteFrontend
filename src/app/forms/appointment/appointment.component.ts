import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppointmentService } from 'src/app/services/appointment.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {
  appointment = {
    patientName: '',
    email: '',
    phone: '',
    appointmentDate: '',
    timeSlot: ''
  };

  availableSlots: string[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {}

  /**
   * Fetch available slots when a date is selected
   */
  getAvailableSlots() {
    if (!this.appointment.appointmentDate) {
      console.error('Date is not selected!');
      return;
    }
  
    // Convert date to ISO format (YYYY-MM-DD) if needed
    const selectedDate = new Date(this.appointment.appointmentDate).toISOString().split('T')[0];
  
    this.appointmentService.getAvailableSlots(selectedDate)
      .subscribe(
        (slots) => {
          console.log('Available Slots:', slots);
          this.availableSlots = slots;
        },
        (error) => {
          console.error('Error fetching available slots:', error);
        }
      );
  }

  /**
   * Validate and Submit Appointment
   */
  bookAppointment() {
    if (!this.appointment.patientName || !this.appointment.email || !this.appointment.phone || !this.appointment.appointmentDate || !this.appointment.timeSlot) {
      this.snackBar.open('Please fill all required fields!', 'Close', {
        duration: 3000,
        panelClass: ['bg-red-500', 'text-white']
      });
      return;
    }

    this.appointmentService.bookAppointment(this.appointment)
      .subscribe(
        (response) => {
          Swal.fire({
            icon: 'success',
            title: 'Appointment Booked!',
            text: 'Your appointment has been successfully booked.',
            confirmButtonColor: '#3085d6'
          });

          // Reset form after successful submission
          this.appointment = {
            patientName: '',
            email: '',
            phone: '',
            appointmentDate: '',
            timeSlot: ''
          };
          this.availableSlots = [];
        },
        (error) => {
          if (error.status === 409) {
            Swal.fire({
              icon: 'error',
              title: 'Slot Already Booked',
              text: 'Please choose a different time slot.',
              confirmButtonColor: '#d33'
            });
            this.getAvailableSlots(); // Refresh available slots
          } else {
            this.snackBar.open('Something went wrong! Please try again.', 'Close', {
              duration: 3000,
              panelClass: ['bg-red-500', 'text-white']
            });
          }
        }
      );
  }
}
