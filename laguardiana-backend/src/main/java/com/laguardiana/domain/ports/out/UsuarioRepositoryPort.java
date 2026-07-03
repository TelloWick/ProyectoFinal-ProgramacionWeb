package com.laguardiana.domain.ports.out;

import com.laguardiana.domain.model.Usuario;

import java.util.Optional;

public interface UsuarioRepositoryPort {

    Usuario guardar(Usuario usuario);

    Optional<Usuario> buscarPorUsername(String username);

}