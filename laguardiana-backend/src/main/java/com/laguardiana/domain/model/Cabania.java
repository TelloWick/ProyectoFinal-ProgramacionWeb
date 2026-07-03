package com.laguardiana.domain.model;

import com.laguardiana.domain.enums.EstadoCabania;

public class Cabania {

    private Long id;

    private String nombre;

    private Integer capacidad;

    private Double precioPorNoche;

    private String descripcion;

    private EstadoCabania estado;

    private String foto;

    public Cabania() {
    }

    public Cabania(Long id,
            String nombre,
            Integer capacidad,
            Double precioPorNoche,
            String descripcion,
            EstadoCabania estado,
            String foto) {

        this.id = id;
        this.nombre = nombre;
        this.capacidad = capacidad;
        this.precioPorNoche = precioPorNoche;
        this.descripcion = descripcion;
        this.estado = estado;
        this.foto = foto;

    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public Integer getCapacidad() {
        return capacidad;
    }

    public void setCapacidad(Integer capacidad) {
        this.capacidad = capacidad;
    }

    public Double getPrecioPorNoche() {
        return precioPorNoche;
    }

    public void setPrecioPorNoche(Double precioPorNoche) {
        this.precioPorNoche = precioPorNoche;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public EstadoCabania getEstado() {
        return estado;
    }

    public void setEstado(EstadoCabania estado) {
        this.estado = estado;
    }

    public String getFoto() {
        return foto;
    }

    public void setFoto(String foto) {
        this.foto = foto;
    }
}