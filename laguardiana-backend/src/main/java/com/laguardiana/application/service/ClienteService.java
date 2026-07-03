package com.laguardiana.application.service;

import com.laguardiana.domain.model.Cliente;
import com.laguardiana.domain.ports.out.ClienteRepositoryPort;

import java.util.List;

public class ClienteService {

    private final ClienteRepositoryPort clienteRepositoryPort;

    public ClienteService(ClienteRepositoryPort clienteRepositoryPort) {
        this.clienteRepositoryPort = clienteRepositoryPort;
    }

    public Cliente guardar(Cliente cliente) {
        return clienteRepositoryPort.guardar(cliente);
    }

    public List<Cliente> listar() {
        return clienteRepositoryPort.listar();
    }

    public Cliente buscarPorId(Long id) {
        return clienteRepositoryPort.buscarPorId(id)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
    }

    public Cliente actualizar(Long id, Cliente cliente) {
        Cliente existente = buscarPorId(id);

        existente.setDni(cliente.getDni());
        existente.setNombre(cliente.getNombre());
        existente.setApellido(cliente.getApellido());
        existente.setTelefono(cliente.getTelefono());
        existente.setCorreo(cliente.getCorreo());

        return clienteRepositoryPort.guardar(existente);
    }

    public void eliminar(Long id) {
        buscarPorId(id);
        clienteRepositoryPort.eliminar(id);
    }
}