package com.reto.creditos.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

// Los totales que mande el cliente se ignoran: el backend los recalcula.
public record SimulationRequest(
        @NotBlank @Size(max = 120) String clientName,
        @NotNull @Positive @Digits(integer = 12, fraction = 2) BigDecimal loanAmount,
        @NotNull @DecimalMin("0.01") @DecimalMax("100") @Digits(integer = 3, fraction = 2) BigDecimal interestRate,
        @NotNull @Min(1) @Max(360) Integer termMonths) {
}
