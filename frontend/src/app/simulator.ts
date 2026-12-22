import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ScheduleTable } from './schedule-table';
import { SimulatorState } from './simulator-state';
import { Plan, SimulationRequest, SimulationService } from './simulation.service';

@Component({
  selector: 'app-simulator',
  imports: [ReactiveFormsModule, CurrencyPipe, ScheduleTable],
  templateUrl: './simulator.html',
})
export class Simulator {
  private api = inject(SimulationService);

  private state = inject(SimulatorState);
  form = this.state.form;
  plan = this.state.plan;
  message = this.state.message;
  error = this.state.error;
  busy = this.state.busy;
  saved = this.state.saved;

  invalid(name: keyof typeof this.form.controls) {
    const c = this.form.controls[name];
    return c.touched && c.invalid;
  }

  clear() {
    this.form.reset(); // el plan y los mensajes se borran al cambiar el formulario
    this.saved.set(false);
  }

  calculate() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.state.request = this.form.getRawValue() as SimulationRequest;
    const sent = this.state.request;
    this.api.calculate(sent).subscribe({
      next: (plan) => {
        if (sent !== this.state.request) return;
        this.plan.set(plan);
        this.saved.set(false);
      },
      error: (e: HttpErrorResponse) => this.showError(e),
    });
  }

  save() {
    const plan = this.plan();
    if (!plan || !this.state.request) return;
    this.busy.set(true);
    this.api.save(this.state.request, plan).subscribe({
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
