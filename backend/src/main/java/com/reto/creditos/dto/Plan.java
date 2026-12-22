package com.reto.creditos.dto;

import java.math.BigDecimal;
import java.util.List;

public record Plan(BigDecimal monthlyPayment, BigDecimal totalInterest,
                   BigDecimal totalPayment, List<Installment> schedule) {
}
