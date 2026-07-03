package com.laguardiana.application.service;

import com.laguardiana.domain.enums.EstadoReserva;
import com.laguardiana.domain.exception.BusinessException;
import com.laguardiana.domain.model.Reserva;
import com.laguardiana.domain.ports.out.ReservaRepositoryPort;

import java.util.List;

public class ReservaService {

    private final ReservaRepositoryPort reservaRepositoryPort;

    public ReservaService(ReservaRepositoryPort reservaRepositoryPort) {
        this.reservaRepositoryPort = reservaRepositoryPort;
    }

    public Reserva guardar(Reserva reserva) {

        boolean existe = reservaRepositoryPort.existeReservaEnFechas(
                reserva.getCabania().getId(),
                reserva.getFechaIngreso(),
                reserva.getFechaSalida());

        if (existe) {
            throw new BusinessException("La cabaña ya se encuentra reservada para esas fechas.");
        }

        reserva.setEstado(EstadoReserva.PENDIENTE);

        return reservaRepositoryPort.guardar(reserva);
    }

    public List<Reserva> listar() {
        return reservaRepositoryPort.listar();
    }

    public Reserva buscarPorId(Long id) {
        return reservaRepositoryPort.buscarPorId(id)
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada."));
    }

    public void eliminar(Long id) {
        buscarPorId(id);
        reservaRepositoryPort.eliminar(id);
    }

    public Reserva checkIn(Long id) {

        Reserva reserva = buscarPorId(id);

        reserva.setEstado(EstadoReserva.CONFIRMADA);

        return reservaRepositoryPort.guardar(reserva);
    }

    public Reserva checkOut(Long id) {

        Reserva reserva = buscarPorId(id);

        reserva.setEstado(EstadoReserva.FINALIZADA);

        return reservaRepositoryPort.guardar(reserva);
    }

}