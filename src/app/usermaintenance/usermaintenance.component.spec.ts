import { TestBed } from '@angular/core/testing';
import { UserMaintenanceComponent } from './usermaintenance.component';

describe('UserMaintenanceComponent', () => {
  let component: UserMaintenanceComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserMaintenanceComponent]
    }).compileComponents();

    const fixture = TestBed.createComponent(UserMaintenanceComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
