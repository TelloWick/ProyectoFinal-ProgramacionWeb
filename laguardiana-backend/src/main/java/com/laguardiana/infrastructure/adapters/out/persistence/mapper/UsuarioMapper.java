package com.laguardiana.infrastructure.adapters.out.persistence.mapper;

import com.laguardiana.domain.model.Usuario;
import com.laguardiana.infrastructure.adapters.out.persistence.entity.UsuarioEntity;
import org.springframework.stereotype.Component;

@Component
public class UsuarioMapper {

    public UsuarioEntity toEntity(Usuario usuario) {

        if (usuario == null) {
            return null;
        }

        return UsuarioEntity.builder()
                .id(usuario.getId())
                .username(usuario.getUsername())
                .password(usuario.getPassword())
                .rol(usuario.getRol())
                .build();

    }

    public Usuario toDomain(UsuarioEntity entity) {

        if (entity == null) {
            return null;
        }

        return new Usuario(
                entity.getId(),
                entity.getUsername(),
                entity.getPassword(),
                entity.getRol());

    }

}