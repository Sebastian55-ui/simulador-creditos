import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

export interface SimulationRequest {
  clientName: string; loanAmount: number; interestRate: number; termMonths: number;
}
export interface Installment {
  number: number; principal: number; interest: number; payment: number; balance: number;
}
export interface Plan {
  monthlyPayment: number; totalInterest: number; totalPayment: number; schedule: Installment[];
}
export interface Simulation extends SimulationRequest {
  id: number; monthlyPayment: number; createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class SimulationService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/api/simulations';

  calculate(r: SimulationRequest) { return this.http.post<Plan>(`${this.url}/calculate`, r); }

  save(r: SimulationRequest, p: Plan) {
    const { schedule, ...totals } = p;
    return this.http.post<Simulation>(this.url, { ...r, ...totals });
  }

  list(filters: { clientName: string; from: string; to: string }) {
    return this.http.get<Simulation[]>(this.url, { params: filters });
  }
}
