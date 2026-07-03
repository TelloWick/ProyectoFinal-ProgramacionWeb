package com.laguardiana.infrastructure.adapters.out.persistence.repository;

import com.laguardiana.infrastructure.adapters.out.persistence.entity.CabaniaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CabaniaJpaRepository extends JpaRepository<CabaniaEntity, Long> {
}