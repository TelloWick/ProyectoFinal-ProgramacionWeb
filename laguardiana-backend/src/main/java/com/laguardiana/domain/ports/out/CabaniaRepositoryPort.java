package com.laguardiana.domain.ports.out;

import com.laguardiana.domain.model.Cabania;

import java.util.List;
import java.util.Optional;

public interface CabaniaRepositoryPort {

    Cabania guardar(Cabania cabania);

    List<Cabania> listar();

    Optional<Cabania> buscarPorId(Long id);

    void eliminar(Long id);

}