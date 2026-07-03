package com.laguardiana.domain.ports.out;

import com.laguardiana.domain.model.Reserva;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ReservaRepositoryPort {

    Reserva guardar(Reserva reserva);

    List<Reserva> listar();

    Optional<Reserva> buscarPorId(Long id);

    void eliminar(Long id);

    List<Reserva> buscarPorCabania(Long cabaniaId);

    boolean existeReservaEnFechas(
            Long cabaniaId,
            LocalDate fechaIngreso,
            LocalDate fechaSalida);
}