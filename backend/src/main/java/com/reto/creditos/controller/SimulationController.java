package com.reto.creditos.controller;

import com.reto.creditos.dto.*;
import com.reto.creditos.entity.Simulation;
import com.reto.creditos.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/simulations")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class SimulationController {
    private final SimulationService service;
    private final AmortizationService amortization;

    @PostMapping("/calculate")
    public Plan calculate(@Valid @RequestBody SimulationRequest r) { return amortization.calculate(r); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Simulation create(@Valid @RequestBody SimulationRequest r) { return service.create(r); }

    @GetMapping
    public List<Simulation> list(
            @RequestParam(defaultValue = "") String clientName,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return service.search(clientName, from, to);
    }

    @GetMapping("/{id}")
    public Simulation get(@PathVariable Long id) { return service.findById(id); }

    @PutMapping("/{id}")
    public Simulation update(@PathVariable Long id, @Valid @RequestBody SimulationRequest r) { return service.update(id, r); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
