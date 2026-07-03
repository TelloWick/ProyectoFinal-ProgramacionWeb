package com.laguardiana.infrastructure.adapters.out.persistence;

import com.laguardiana.domain.model.Reserva;
import com.laguardiana.domain.ports.out.ReservaRepositoryPort;
import com.laguardiana.infrastructure.adapters.out.persistence.mapper.ReservaMapper;
import com.laguardiana.infrastructure.adapters.out.persistence.repository.ReservaJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ReservaPersistenceAdapter implements ReservaRepositoryPort {

    private final ReservaJpaRepository reservaJpaRepository;
    private final ReservaMapper reservaMapper;

    @Override
    public Reserva guardar(Reserva reserva) {
        return reservaMapper.toDomain(
                reservaJpaRepository.save(reservaMapper.toEntity(reserva)));
    }

    @Override
    public List<Reserva> listar() {
        return reservaJpaRepository.findAll()
                .stream()
                .map(reservaMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<Reserva> buscarPorId(Long id) {
        return reservaJpaRepository.findById(id)
                .map(reservaMapper::toDomain);
    }

    @Override
    public void eliminar(Long id) {
        reservaJpaRepository.deleteById(id);
    }

    @Override
    public List<Reserva> buscarPorCabania(Long cabaniaId) {
        return listar().stream()
                .filter(r -> r.getCabania().getId().equals(cabaniaId))
                .toList();
    }

    @Override
    public boolean existeReservaEnFechas(Long cabaniaId, LocalDate fechaIngreso, LocalDate fechaSalida) {
        return reservaJpaRepository.existeReservaEnFechas(cabaniaId, fechaIngreso, fechaSalida);
    }
}