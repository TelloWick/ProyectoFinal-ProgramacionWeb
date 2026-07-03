package com.laguardiana.infrastructure.adapters.out.persistence;

import com.laguardiana.domain.model.Cliente;
import com.laguardiana.domain.ports.out.ClienteRepositoryPort;
import com.laguardiana.infrastructure.adapters.out.persistence.mapper.ClienteMapper;
import com.laguardiana.infrastructure.adapters.out.persistence.repository.ClienteJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ClientePersistenceAdapter implements ClienteRepositoryPort {

    private final ClienteJpaRepository clienteJpaRepository;
    private final ClienteMapper clienteMapper;

    @Override
    public Cliente guardar(Cliente cliente) {
        return clienteMapper.toDomain(
                clienteJpaRepository.save(clienteMapper.toEntity(cliente)));
    }

    @Override
    public List<Cliente> listar() {
        return clienteJpaRepository.findAll()
                .stream()
                .map(clienteMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<Cliente> buscarPorId(Long id) {
        return clienteJpaRepository.findById(id)
                .map(clienteMapper::toDomain);
    }

    @Override
    public void eliminar(Long id) {
        clienteJpaRepository.deleteById(id);
    }
}