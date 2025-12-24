import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicle',
  templateUrl: './vehicle.component.html'
})
export class VehicleComponent {
  vehicles: any[] = [];           // Initial value
  loading = false;

  constructor(private http: HttpClient) {}

  formatVehicleInfo(make: string, model: string): string {
    return `${make} - ${model}`;
  }

  fetchVehicles(): void {
    this.loading = true;
    this.http.get('https://6128991386a213001729f9df.mockapi.io/test/v1/jurisdiction')
      .subscribe((data: any) => {
        this.vehicles = data;
        this.loading = false;
      });
  }

  onButtonClick(): void {
    this.fetchVehicles();
  }
}
