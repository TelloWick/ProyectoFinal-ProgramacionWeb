package com.laguardiana.infrastructure.adapters.in.dto;

import com.laguardiana.domain.enums.RolUsuario;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequest {
    private String username;
    private String password;
    private RolUsuario rol;
}