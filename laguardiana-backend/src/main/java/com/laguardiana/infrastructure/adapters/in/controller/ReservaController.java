package com.laguardiana.infrastructure.adapters.in.controller;

import com.laguardiana.application.service.ReservaService;
import com.laguardiana.domain.model.Reserva;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservas")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReservaController {

    private final ReservaService reservaService;

    @GetMapping
    public List<Reserva> listar() {
        return reservaService.listar();
    }

    @PostMapping
    public Reserva guardar(@RequestBody Reserva reserva) {
        return reservaService.guardar(reserva);
    }

    @PutMapping("/{id}/check-in")
    public Reserva checkIn(@PathVariable Long id) {
        return reservaService.checkIn(id);
    }

    @PutMapping("/{id}/check-out")
    public Reserva checkOut(@PathVariable Long id) {
        return reservaService.checkOut(id);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        reservaService.eliminar(id);
    }
}