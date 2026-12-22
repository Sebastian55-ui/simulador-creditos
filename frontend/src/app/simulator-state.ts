import { Injectable, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Plan, SimulationRequest } from './simulation.service';

// Vive mientras la aplicación esté abierta: conserva los datos al cambiar de pestaña
@Injectable({ providedIn: 'root' })
export class SimulatorState {
  private fb = inject(FormBuilder);

  form = this.fb.group({
    clientName: ['', [Validators.required, Validators.pattern(/.*\S.*/), Validators.maxLength(120)]],
    loanAmount: [null as number | null, [Validators.required, Validators.min(1)]],
    interestRate: [null as number | null, [Validators.required, Validators.min(0.01), Validators.max(100)]],
    termMonths: [null as number | null, [Validators.required, Validators.min(1), Validators.max(360), Validators.pattern(/^\d+$/)]],
  });

  plan = signal<Plan | null>(null);
  message = signal('');
  error = signal('');
  busy = signal(false);
  saved = signal(false);
  request?: SimulationRequest;

  constructor() {
    // Si cambian los datos, el plan anterior ya no es válido
    this.form.valueChanges.subscribe(() => {
      this.request = undefined;
      this.plan.set(null);
      this.message.set('');
      this.error.set('');
    });
  }
}
