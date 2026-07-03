package com.laguardiana.domain.model;

import com.laguardiana.domain.enums.RolUsuario;

public class Usuario {

    private Long id;
    private String username;
    private String password;
    private RolUsuario rol;

    public Usuario() {
    }

    public Usuario(Long id, String username, String password, RolUsuario rol) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.rol = rol;
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }

    public RolUsuario getRol() {
        return rol;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setRol(RolUsuario rol) {
        this.rol = rol;
    }
}