package com.laguardiana.application.service;

import com.laguardiana.domain.enums.EstadoCabania;
import com.laguardiana.domain.model.Cabania;
import com.laguardiana.domain.ports.out.CabaniaRepositoryPort;

import java.util.List;

public class CabaniaService {

    private final CabaniaRepositoryPort cabaniaRepositoryPort;

    public CabaniaService(CabaniaRepositoryPort cabaniaRepositoryPort) {
        this.cabaniaRepositoryPort = cabaniaRepositoryPort;
    }

    public Cabania guardar(Cabania cabania) {
        if (cabania.getEstado() == null) {
            cabania.setEstado(EstadoCabania.DISPONIBLE);
        }
        return cabaniaRepositoryPort.guardar(cabania);
    }

    public List<Cabania> listar() {
        return cabaniaRepositoryPort.listar();
    }

    public Cabania buscarPorId(Long id) {
        return cabaniaRepositoryPort.buscarPorId(id)
                .orElseThrow(() -> new RuntimeException("Cabaña no encontrada"));
    }

    public Cabania actualizar(Long id, Cabania cabania) {
        Cabania existente = buscarPorId(id);

        existente.setNombre(cabania.getNombre());
        existente.setCapacidad(cabania.getCapacidad());
        existente.setPrecioPorNoche(cabania.getPrecioPorNoche());
        existente.setDescripcion(cabania.getDescripcion());
        existente.setEstado(cabania.getEstado());
        existente.setFoto(cabania.getFoto());

        return cabaniaRepositoryPort.guardar(existente);
    }

    public void eliminar(Long id) {
        buscarPorId(id);
        cabaniaRepositoryPort.eliminar(id);
    }
}