package com.reto.creditos.dto;

import java.math.BigDecimal;

public record Installment(int number, BigDecimal principal, BigDecimal interest,
                          BigDecimal payment, BigDecimal balance) {
}
