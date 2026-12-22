package com.reto.creditos.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "simulations")
@Getter @Setter @NoArgsConstructor
public class Simulation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 120)
    private String clientName;
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal loanAmount;
    @Column(nullable = false, precision = 6, scale = 2)
    private BigDecimal interestRate;
    @Column(nullable = false)
    private Integer termMonths;
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal monthlyPayment;
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal totalInterest;
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal totalPayment;
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() { createdAt = LocalDateTime.now(); }
}
