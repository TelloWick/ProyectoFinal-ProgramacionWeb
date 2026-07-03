package com.laguardiana.domain.model;

import com.laguardiana.domain.enums.EstadoReserva;

import java.time.LocalDate;

public class Reserva {

    private Long id;

    private Cliente cliente;

    private Cabania cabania;

    private LocalDate fechaIngreso;

    private LocalDate fechaSalida;

    private Integer cantidadPersonas;

    private EstadoReserva estado;

    public Reserva() {
    }

    public Reserva(Long id,
            Cliente cliente,
            Cabania cabania,
            LocalDate fechaIngreso,
            LocalDate fechaSalida,
            Integer cantidadPersonas,
            EstadoReserva estado) {

        this.id = id;
        this.cliente = cliente;
        this.cabania = cabania;
        this.fechaIngreso = fechaIngreso;
        this.fechaSalida = fechaSalida;
        this.cantidadPersonas = cantidadPersonas;
        this.estado = estado;
    }

    public Long getId() {
        return id;
    }

    public Cliente getCliente() {
        return cliente;
    }

    public Cabania getCabania() {
        return cabania;
    }

    public LocalDate getFechaIngreso() {
        return fechaIngreso;
    }

    public LocalDate getFechaSalida() {
        return fechaSalida;
    }

    public Integer getCantidadPersonas() {
        return cantidadPersonas;
    }

    public EstadoReserva getEstado() {
        return estado;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setCliente(Cliente cliente) {
        this.cliente = cliente;
    }

    public void setCabania(Cabania cabania) {
        this.cabania = cabania;
    }

    public void setFechaIngreso(LocalDate fechaIngreso) {
        this.fechaIngreso = fechaIngreso;
    }

    public void setFechaSalida(LocalDate fechaSalida) {
        this.fechaSalida = fechaSalida;
    }

    public void setCantidadPersonas(Integer cantidadPersonas) {
        this.cantidadPersonas = cantidadPersonas;
    }

    public void setEstado(EstadoReserva estado) {
        this.estado = estado;
    }
}