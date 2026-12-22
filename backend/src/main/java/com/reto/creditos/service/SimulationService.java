package com.reto.creditos.service;

import com.reto.creditos.dto.*;
import com.reto.creditos.entity.Simulation;
import com.reto.creditos.exception.NotFoundException;
import com.reto.creditos.repository.SimulationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SimulationService {
    private final SimulationRepository repository;
    private final AmortizationService amortization;

    public Simulation create(SimulationRequest r) {
        return save(new Simulation(), r);
    }

    public Simulation update(Long id, SimulationRequest r) {
        return save(findById(id), r);
    }

    public List<Simulation> search(String name) {
        return repository.findByClientNameContainingIgnoreCaseOrderByCreatedAtDesc(name);
    }

    public Simulation findById(Long id) {
        return repository.findById(id).orElseThrow(() -> new NotFoundException("No existe la simulación " + id));
    }

    public void delete(Long id) {
        repository.delete(findById(id));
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
