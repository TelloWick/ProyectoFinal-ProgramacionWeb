package com.laguardiana.infrastructure.adapters.out.persistence.entity;

import com.laguardiana.domain.enums.EstadoReserva;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "reservas")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReservaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cliente_id")
    private ClienteEntity cliente;

    @ManyToOne
    @JoinColumn(name = "cabania_id")
    private CabaniaEntity cabania;

    private LocalDate fechaIngreso;

    private LocalDate fechaSalida;

    private Integer cantidadPersonas;

    @Enumerated(EnumType.STRING)
    private EstadoReserva estado;
}