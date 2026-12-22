package com.reto.creditos.dto;

import com.reto.creditos.entity.Simulation;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SimulationResponse(Long id, String clientName, BigDecimal loanAmount, BigDecimal interestRate,
                                 Integer termMonths, BigDecimal monthlyPayment, BigDecimal totalInterest,
                                 BigDecimal totalPayment, LocalDateTime createdAt) {

    public static SimulationResponse from(Simulation s) {
        return new SimulationResponse(s.getId(), s.getClientName(), s.getLoanAmount(), s.getInterestRate(),
                s.getTermMonths(), s.getMonthlyPayment(), s.getTotalInterest(), s.getTotalPayment(), s.getCreatedAt());
    }
}
