import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { Simulation, SimulationService } from './simulation.service';

@Component({
  selector: 'app-history',
  imports: [ReactiveFormsModule, CurrencyPipe, DatePipe],
  template: `
    <h1>Histórico de simulaciones</h1>
    <label>Buscar por nombre <input [formControl]="search"></label>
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
  search = new FormControl('', { nonNullable: true });

  state = toSignal(this.search.valueChanges.pipe(
    debounceTime(300),
    startWith(''),
    distinctUntilChanged(),
    switchMap((name) => this.api.list(name).pipe(
      map((items) => ({ items, failed: false })),
      catchError(() => of({ items: [] as Simulation[], failed: true })),
    )),
  ));
}
