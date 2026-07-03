package com.laguardiana.infrastructure.adapters.out.persistence;

import com.laguardiana.domain.model.Usuario;
import com.laguardiana.domain.ports.out.UsuarioRepositoryPort;
import com.laguardiana.infrastructure.adapters.out.persistence.mapper.UsuarioMapper;
import com.laguardiana.infrastructure.adapters.out.persistence.repository.UsuarioJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
public class UsuarioPersistenceAdapter implements UsuarioRepositoryPort {

    private final UsuarioJpaRepository usuarioJpaRepository;
    private final UsuarioMapper usuarioMapper;

    @Override
    public Usuario guardar(Usuario usuario) {

        return usuarioMapper.toDomain(
                usuarioJpaRepository.save(
                        usuarioMapper.toEntity(usuario)));

    }

    @Override
    public Optional<Usuario> buscarPorUsername(String username) {

        return usuarioJpaRepository.findByUsername(username)
                .map(usuarioMapper::toDomain);

    }

}