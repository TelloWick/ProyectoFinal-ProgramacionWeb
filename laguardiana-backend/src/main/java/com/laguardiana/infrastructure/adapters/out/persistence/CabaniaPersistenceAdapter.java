package com.laguardiana.infrastructure.adapters.out.persistence;

import com.laguardiana.domain.model.Cabania;
import com.laguardiana.domain.ports.out.CabaniaRepositoryPort;
import com.laguardiana.infrastructure.adapters.out.persistence.mapper.CabaniaMapper;
import com.laguardiana.infrastructure.adapters.out.persistence.repository.CabaniaJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class CabaniaPersistenceAdapter implements CabaniaRepositoryPort {

    private final CabaniaJpaRepository cabaniaJpaRepository;
    private final CabaniaMapper cabaniaMapper;

    @Override
    public Cabania guardar(Cabania cabania) {
        return cabaniaMapper.toDomain(
                cabaniaJpaRepository.save(cabaniaMapper.toEntity(cabania)));
    }

    @Override
    public List<Cabania> listar() {
        return cabaniaJpaRepository.findAll()
                .stream()
                .map(cabaniaMapper::toDomain)
                .toList();
    }

    @Override
    public Optional<Cabania> buscarPorId(Long id) {
        return cabaniaJpaRepository.findById(id)
                .map(cabaniaMapper::toDomain);
    }

    @Override
    public void eliminar(Long id) {
        cabaniaJpaRepository.deleteById(id);
    }
}