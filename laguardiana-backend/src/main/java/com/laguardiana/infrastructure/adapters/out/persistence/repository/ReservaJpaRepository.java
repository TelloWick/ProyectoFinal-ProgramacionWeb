package com.laguardiana.infrastructure.adapters.out.persistence.repository;

import com.laguardiana.infrastructure.adapters.out.persistence.entity.ReservaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;

@Repository
public interface ReservaJpaRepository extends JpaRepository<ReservaEntity, Long> {

    @Query("""
                SELECT COUNT(r) > 0
                FROM ReservaEntity r
                WHERE r.cabania.id = :cabaniaId
                AND r.estado <> 'CANCELADA'
                AND r.fechaIngreso <= :fechaSalida
                AND r.fechaSalida >= :fechaIngreso
            """)
    boolean existeReservaEnFechas(Long cabaniaId, LocalDate fechaIngreso, LocalDate fechaSalida);
}