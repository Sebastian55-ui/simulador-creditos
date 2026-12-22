import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Installment } from './simulation.service';

@Component({
  selector: 'app-schedule-table',
  imports: [CurrencyPipe],
  template: `
    <div class="scroll">
      <table>
        <thead>
          <tr><th>Cuota</th><th>Abono a capital</th><th>Interés del mes</th><th>Valor cuota</th><th>Saldo pendiente</th></tr>
        </thead>
        <tbody>
          @for (row of rows(); track row.number) {
            <tr>
              <td>{{ row.number }}</td>
              <td>{{ row.principal | currency: 'COP' : 'symbol-narrow' }}</td>
              <td>{{ row.interest | currency: 'COP' : 'symbol-narrow' }}</td>
              <td>{{ row.payment | currency: 'COP' : 'symbol-narrow' }}</td>
              <td>{{ row.balance | currency: 'COP' : 'symbol-narrow' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>`,
})
export class ScheduleTable {
  rows = input.required<Installment[]>();
}
