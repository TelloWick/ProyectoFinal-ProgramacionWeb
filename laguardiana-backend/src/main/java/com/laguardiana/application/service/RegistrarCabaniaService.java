package com.laguardiana.application.service;

import com.laguardiana.domain.model.Cabania;
import com.laguardiana.domain.ports.out.CabaniaRepositoryPort;

public class RegistrarCabaniaService {

    private final CabaniaRepositoryPort cabaniaRepositoryPort;

    public RegistrarCabaniaService(CabaniaRepositoryPort cabaniaRepositoryPort) {
        this.cabaniaRepositoryPort = cabaniaRepositoryPort;
    }

    public Cabania ejecutar(Cabania cabania) {
        return cabaniaRepositoryPort.guardar(cabania);
    }
}