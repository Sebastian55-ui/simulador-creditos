package com.reto.creditos.service;

import com.reto.creditos.dto.*;
import org.springframework.stereotype.Service;
import java.math.*;
import java.util.ArrayList;
import java.util.List;

@Service
public class AmortizationService {

    public Plan calculate(SimulationRequest r) {
        BigDecimal amount = r.loanAmount();
        int n = r.termMonths();
        // Tasa efectiva anual -> tasa mensual equivalente
        double i = Math.pow(1 + r.interestRate().doubleValue() / 100, 1.0 / 12) - 1;
        BigDecimal rate = BigDecimal.valueOf(i);
        BigDecimal payment = money(BigDecimal.valueOf(
                amount.doubleValue() * i / (1 - Math.pow(1 + i, -n))));

        List<Installment> schedule = new ArrayList<>();
        BigDecimal balance = amount;
        BigDecimal totalInterest = BigDecimal.ZERO;
        for (int k = 1; k <= n; k++) {
            BigDecimal interest = money(balance.multiply(rate));
            // La última cuota absorbe las diferencias de redondeo
            BigDecimal principal = k == n ? balance : payment.subtract(interest).min(balance);
            balance = balance.subtract(principal);
            totalInterest = totalInterest.add(interest);
            schedule.add(new Installment(k, principal, interest, principal.add(interest), balance));
        }
        return new Plan(payment, totalInterest, amount.add(totalInterest), schedule);
    }

    private BigDecimal money(BigDecimal v) {
        return v.setScale(2, RoundingMode.HALF_UP);
    }
}
