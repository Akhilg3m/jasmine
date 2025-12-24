import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { VehicleComponent } from './vehicle.component';

/**
 * =====================================================
 * VEHICLE COMPONENT TESTS
 * =====================================================
 * These tests are specific to the VehicleComponent functionality:
 * - Initial state
 * - API calls
 * - User interactions
 */

describe('VehicleComponent', () => {
  let component: VehicleComponent;
  let fixture: ComponentFixture<VehicleComponent>;
  let httpMock: HttpTestingController;

  const API_URL = 'https://6128991386a213001729f9df.mockapi.io/test/v1/jurisdiction';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [VehicleComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  // =====================================================
  // 1. COMPONENT CREATION
  // =====================================================

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // =====================================================
  // 2. INITIAL VALUE CHECKS
  // =====================================================

  it('should have empty vehicles array initially', () => {
    expect(component.vehicles).toEqual([]);
  });

  it('should have loading as false initially', () => {
    expect(component.loading).toBeFalse();
  });

  // =====================================================
  // 3. FUNCTION RETURN VALUE CHECKS
  // =====================================================

  it('should format vehicle info correctly', () => {
    const result = component.formatVehicleInfo('Toyota', 'Camry');
    expect(result).toBe('Toyota - Camry');
  });

  it('should format different vehicle info correctly', () => {
    expect(component.formatVehicleInfo('Honda', 'Civic')).toBe('Honda - Civic');
    expect(component.formatVehicleInfo('Ford', 'Mustang')).toBe('Ford - Mustang');
    expect(component.formatVehicleInfo('BMW', 'X5')).toBe('BMW - X5');
  });

  it('should handle empty strings in formatVehicleInfo', () => {
    expect(component.formatVehicleInfo('', '')).toBe(' - ');
    expect(component.formatVehicleInfo('Toyota', '')).toBe('Toyota - ');
  });

  // =====================================================
  // 4. API CALL CHECKS
  // =====================================================

  it('should set loading to true when fetching vehicles', () => {
    component.fetchVehicles();
    expect(component.loading).toBeTrue();

    // Cleanup: flush the pending request
    const req = httpMock.expectOne(API_URL);
    req.flush([]);
  });

  it('should fetch vehicles from API', fakeAsync(() => {
    const mockVehicles = [
      { id: 1, name: 'Vehicle 1' },
      { id: 2, name: 'Vehicle 2' }
    ];

    component.fetchVehicles();

    const req = httpMock.expectOne(API_URL);
    expect(req.request.method).toBe('GET');
    req.flush(mockVehicles);
    tick();

    expect(component.vehicles).toEqual(mockVehicles);
    expect(component.loading).toBeFalse();
  }));

  it('should handle empty API response', fakeAsync(() => {
    component.fetchVehicles();

    const req = httpMock.expectOne(API_URL);
    req.flush([]);
    tick();

    expect(component.vehicles).toEqual([]);
    expect(component.loading).toBeFalse();
  }));

  it('should update vehicles array after API call', fakeAsync(() => {
    const mockVehicles = [{ id: 1, name: 'Test Vehicle' }];

    expect(component.vehicles.length).toBe(0);

    component.fetchVehicles();
    httpMock.expectOne(API_URL).flush(mockVehicles);
    tick();

    expect(component.vehicles.length).toBe(1);
    expect(component.vehicles[0].name).toBe('Test Vehicle');
  }));

  // =====================================================
  // 5. EVENT CHECKS
  // =====================================================

  it('should call fetchVehicles when button is clicked', () => {
    spyOn(component, 'fetchVehicles');

    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('click', null);

    expect(component.fetchVehicles).toHaveBeenCalled();
  });

  it('should call onButtonClick which triggers fetchVehicles', () => {
    spyOn(component, 'fetchVehicles');

    component.onButtonClick();

    expect(component.fetchVehicles).toHaveBeenCalled();
  });

  // =====================================================
  // 6. DOM / TEMPLATE CHECKS
  // =====================================================

  it('should have a Load Vehicles button', () => {
    const button = fixture.debugElement.query(By.css('button'));
    expect(button).toBeTruthy();
    expect(button.nativeElement.textContent).toContain('Load Vehicles');
  });

  it('should display heading', () => {
    const heading = fixture.debugElement.query(By.css('h2'));
    expect(heading.nativeElement.textContent).toBe('Vehicles');
  });

  it('should not display loading initially', () => {
    const loading = fixture.debugElement.query(By.css('div'));
    expect(loading.nativeElement.textContent).not.toContain('Loading...');
  });
});
