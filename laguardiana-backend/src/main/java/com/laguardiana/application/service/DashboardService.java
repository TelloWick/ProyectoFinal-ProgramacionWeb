package com.laguardiana.application.service;

import com.laguardiana.domain.enums.EstadoCabania;
import com.laguardiana.domain.enums.EstadoReserva;
import com.laguardiana.domain.ports.out.CabaniaRepositoryPort;
import com.laguardiana.domain.ports.out.ClienteRepositoryPort;
import com.laguardiana.domain.ports.out.ReservaRepositoryPort;

import java.util.HashMap;
import java.util.Map;

public class DashboardService {

    private final CabaniaRepositoryPort cabaniaRepositoryPort;
    private final ClienteRepositoryPort clienteRepositoryPort;
    private final ReservaRepositoryPort reservaRepositoryPort;

    public DashboardService(
            CabaniaRepositoryPort cabaniaRepositoryPort,
            ClienteRepositoryPort clienteRepositoryPort,
            ReservaRepositoryPort reservaRepositoryPort) {
        this.cabaniaRepositoryPort = cabaniaRepositoryPort;
        this.clienteRepositoryPort = clienteRepositoryPort;
        this.reservaRepositoryPort = reservaRepositoryPort;
    }

    public Map<String, Long> obtenerDashboard() {

        Map<String, Long> data = new HashMap<>();

        data.put("totalCabanias", (long) cabaniaRepositoryPort.listar().size());
        data.put("totalClientes", (long) clienteRepositoryPort.listar().size());
        data.put("totalReservas", (long) reservaRepositoryPort.listar().size());

        data.put("cabaniasDisponibles", cabaniaRepositoryPort.listar().stream()
                .filter(c -> c.getEstado() == EstadoCabania.DISPONIBLE)
                .count());

        data.put("cabaniasOcupadas", cabaniaRepositoryPort.listar().stream()
                .filter(c -> c.getEstado() == EstadoCabania.OCUPADA)
                .count());

        data.put("reservasPendientes", reservaRepositoryPort.listar().stream()
                .filter(r -> r.getEstado() == EstadoReserva.PENDIENTE)
                .count());

        return data;
    }
}