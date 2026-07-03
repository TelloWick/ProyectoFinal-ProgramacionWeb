package com.laguardiana.infrastructure.adapters.out.persistence.mapper;

import com.laguardiana.domain.model.Reserva;
import com.laguardiana.infrastructure.adapters.out.persistence.entity.ReservaEntity;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ReservaMapper {

    private final ClienteMapper clienteMapper;
    private final CabaniaMapper cabaniaMapper;

    public ReservaEntity toEntity(Reserva reserva) {
        if (reserva == null)
            return null;

        return ReservaEntity.builder()
                .id(reserva.getId())
                .cliente(clienteMapper.toEntity(reserva.getCliente()))
                .cabania(cabaniaMapper.toEntity(reserva.getCabania()))
                .fechaIngreso(reserva.getFechaIngreso())
                .fechaSalida(reserva.getFechaSalida())
                .cantidadPersonas(reserva.getCantidadPersonas())
                .estado(reserva.getEstado())
                .build();
    }

    public Reserva toDomain(ReservaEntity entity) {
        if (entity == null)
            return null;

        return new Reserva(
                entity.getId(),
                clienteMapper.toDomain(entity.getCliente()),
                cabaniaMapper.toDomain(entity.getCabania()),
                entity.getFechaIngreso(),
                entity.getFechaSalida(),
                entity.getCantidadPersonas(),
                entity.getEstado());
    }
}