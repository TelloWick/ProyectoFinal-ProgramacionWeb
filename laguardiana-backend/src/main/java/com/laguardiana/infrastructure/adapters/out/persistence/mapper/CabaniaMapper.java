package com.laguardiana.infrastructure.adapters.out.persistence.mapper;

import com.laguardiana.domain.model.Cabania;
import com.laguardiana.infrastructure.adapters.out.persistence.entity.CabaniaEntity;
import org.springframework.stereotype.Component;

@Component
public class CabaniaMapper {

    public CabaniaEntity toEntity(Cabania cabania) {

        if (cabania == null) {
            return null;
        }

        return CabaniaEntity.builder()
                .id(cabania.getId())
                .nombre(cabania.getNombre())
                .capacidad(cabania.getCapacidad())
                .precioPorNoche(cabania.getPrecioPorNoche())
                .descripcion(cabania.getDescripcion())
                .estado(cabania.getEstado())
                .foto(cabania.getFoto())
                .build();
    }

    public Cabania toDomain(CabaniaEntity entity) {

        if (entity == null) {
            return null;
        }

        return new Cabania(
                entity.getId(),
                entity.getNombre(),
                entity.getCapacidad(),
                entity.getPrecioPorNoche(),
                entity.getDescripcion(),
                entity.getEstado(),
                entity.getFoto());
    }

}