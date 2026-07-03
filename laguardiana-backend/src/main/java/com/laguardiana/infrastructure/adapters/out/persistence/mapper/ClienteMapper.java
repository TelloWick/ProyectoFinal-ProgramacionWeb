package com.laguardiana.infrastructure.adapters.out.persistence.mapper;

import com.laguardiana.domain.model.Cliente;
import com.laguardiana.infrastructure.adapters.out.persistence.entity.ClienteEntity;
import org.springframework.stereotype.Component;

@Component
public class ClienteMapper {

    public ClienteEntity toEntity(Cliente cliente) {
        if (cliente == null)
            return null;

        return ClienteEntity.builder()
                .id(cliente.getId())
                .dni(cliente.getDni())
                .nombre(cliente.getNombre())
                .apellido(cliente.getApellido())
                .telefono(cliente.getTelefono())
                .correo(cliente.getCorreo())
                .build();
    }

    public Cliente toDomain(ClienteEntity entity) {
        if (entity == null)
            return null;

        return new Cliente(
                entity.getId(),
                entity.getDni(),
                entity.getNombre(),
                entity.getApellido(),
                entity.getTelefono(),
                entity.getCorreo());
    }
}