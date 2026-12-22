import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ScheduleTable } from './schedule-table';
import { Plan, SimulationRequest, SimulationService } from './simulation.service';

@Component({
  selector: 'app-simulator',
  imports: [ReactiveFormsModule, CurrencyPipe, ScheduleTable],
  templateUrl: './simulator.html',
})
export class Simulator {
  private api = inject(SimulationService);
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
  private request?: SimulationRequest;

  constructor() {
    // Si cambian los datos, el plan anterior ya no es válido
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.plan.set(null);
      this.message.set('');
      this.error.set('');
    });
  }

  invalid(name: keyof typeof this.form.controls) {
    const c = this.form.controls[name];
    return c.touched && c.invalid;
  }

  calculate() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.request = this.form.getRawValue() as SimulationRequest;
    const sent = this.request;
    this.api.calculate(sent).subscribe({
      next: (plan) => {
        if (sent !== this.request) return;
        this.plan.set(plan);
        this.saved.set(false);
      },
      error: (e: HttpErrorResponse) => this.showError(e),
    });
  }

  save() {
    const plan = this.plan();
    if (!plan || !this.request) return;
    this.busy.set(true);
    this.api.save(this.request, plan).subscribe({
      next: () => { this.busy.set(false); this.saved.set(true); this.message.set('Simulación guardada.'); },
      error: (e: HttpErrorResponse) => { this.busy.set(false); this.showError(e); },
    });
  }

  private showError(e: HttpErrorResponse) {
    this.error.set(e.status === 0
      ? 'No hay conexión con el servidor. Revisa que el backend esté encendido.'
      : 'No se pudo completar la solicitud. Revisa los datos e intenta de nuevo.');
  }
}
