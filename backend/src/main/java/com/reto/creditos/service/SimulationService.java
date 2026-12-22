package com.reto.creditos.service;

import com.reto.creditos.dto.*;
import com.reto.creditos.entity.Simulation;
import com.reto.creditos.exception.NotFoundException;
import com.reto.creditos.repository.SimulationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SimulationService {
    private final SimulationRepository repository;
    private final AmortizationService amortization;

    public SimulationResponse create(SimulationRequest r) {
        return SimulationResponse.from(save(new Simulation(), r));
    }

    public SimulationResponse update(Long id, SimulationRequest r) {
        return SimulationResponse.from(save(findEntity(id), r));
    }

    public List<SimulationResponse> search(String name, LocalDate from, LocalDate to) {
        LocalDateTime start = from == null ? LocalDate.of(1970, 1, 1).atStartOfDay() : from.atStartOfDay();
        // "to" incluye el día completo
        LocalDateTime end = to == null ? LocalDate.of(9999, 1, 1).atStartOfDay() : to.plusDays(1).atStartOfDay();
        return repository.findByClientNameContainingIgnoreCaseAndCreatedAtGreaterThanEqualAndCreatedAtLessThanOrderByCreatedAtDesc(
                name, start, end).stream().map(SimulationResponse::from).toList();
    }

    public SimulationResponse findById(Long id) {
        return SimulationResponse.from(findEntity(id));
    }

    private Simulation findEntity(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("No existe la simulación " + id));
    }

    public void delete(Long id) {
        repository.delete(findEntity(id));
    }

    private Simulation save(Simulation s, SimulationRequest r) {
        Plan plan = amortization.calculate(r);
        s.setClientName(r.clientName().trim());
        s.setLoanAmount(r.loanAmount());
        s.setInterestRate(r.interestRate());
        s.setTermMonths(r.termMonths());
        s.setMonthlyPayment(plan.monthlyPayment());
        s.setTotalInterest(plan.totalInterest());
        s.setTotalPayment(plan.totalPayment());
        return repository.save(s);
    }
}
