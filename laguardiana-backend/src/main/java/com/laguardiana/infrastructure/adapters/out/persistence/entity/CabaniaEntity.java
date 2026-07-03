package com.laguardiana.infrastructure.adapters.out.persistence.entity;

import com.laguardiana.domain.enums.EstadoCabania;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cabanias")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CabaniaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    private Integer capacidad;

    @Column(name = "precio_por_noche")
    private Double precioPorNoche;

    @Column(length = 500)
    private String descripcion;

    @Enumerated(EnumType.STRING)
    private EstadoCabania estado;

    private String foto;

}