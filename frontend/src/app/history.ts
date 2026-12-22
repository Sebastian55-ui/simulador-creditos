import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, map, of, startWith, switchMap } from 'rxjs';
import { Simulation, SimulationService } from './simulation.service';

@Component({
  selector: 'app-history',
  imports: [ReactiveFormsModule, CurrencyPipe, DatePipe],
  template: `
    <h1>Histórico de simulaciones</h1>
    <form [formGroup]="filters">
      <label>Buscar por nombre <input formControlName="clientName"></label>
      <label>Desde <input type="date" formControlName="from"></label>
      <label>Hasta <input type="date" formControlName="to"></label>
    </form>
    @if (state(); as s) {
      @if (s.failed) {
        <p class="error">No se pudo cargar el histórico. Revisa que el backend esté encendido y recarga.</p>
      } @else {
        <div class="scroll">
          <table>
            <thead>
              <tr><th>Fecha</th><th>Cliente</th><th>Monto</th><th>Plazo (meses)</th><th>Tasa EA</th><th>Cuota mensual</th></tr>
            </thead>
            <tbody>
              @for (item of s.items; track item.id) {
                <tr>
                  <td>{{ item.createdAt | date: 'dd/MM/yyyy HH:mm' }}</td>
                  <td>{{ item.clientName }}</td>
                  <td>{{ item.loanAmount | currency: 'COP' : 'symbol-narrow' }}</td>
                  <td>{{ item.termMonths }}</td>
                  <td>{{ item.interestRate }}%</td>
                  <td>{{ item.monthlyPayment | currency: 'COP' : 'symbol-narrow' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="6">No hay simulaciones para mostrar.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    }`,
})
export class History {
  private api = inject(SimulationService);
  filters = new FormGroup({
    clientName: new FormControl('', { nonNullable: true }),
    from: new FormControl('', { nonNullable: true }),
    to: new FormControl('', { nonNullable: true }),
  });

  state = toSignal(this.filters.valueChanges.pipe(
    debounceTime(300),
    startWith(null),
    map(() => this.filters.getRawValue()),
    switchMap((filters) => this.api.list(filters).pipe(
      map((items) => ({ items, failed: false })),
      catchError(() => of({ items: [] as Simulation[], failed: true })),
    )),
  ));
}
