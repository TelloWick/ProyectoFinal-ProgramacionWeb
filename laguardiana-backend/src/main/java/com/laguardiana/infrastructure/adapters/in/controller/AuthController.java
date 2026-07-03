package com.laguardiana.infrastructure.adapters.in.controller;

import com.laguardiana.domain.model.Usuario;
import com.laguardiana.domain.ports.out.UsuarioRepositoryPort;
import com.laguardiana.infrastructure.adapters.in.dto.LoginRequest;
import com.laguardiana.infrastructure.adapters.in.dto.LoginResponse;
import com.laguardiana.infrastructure.adapters.in.dto.RegisterRequest;
import com.laguardiana.infrastructure.security.jwt.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UsuarioRepositoryPort usuarioRepositoryPort;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public Usuario registrar(@RequestBody RegisterRequest request) {

        Usuario usuario = new Usuario();
        usuario.setUsername(request.getUsername());
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuario.setRol(request.getRol());

        return usuarioRepositoryPort.guardar(usuario);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()));

        Usuario usuario = usuarioRepositoryPort.buscarPorUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        String token = jwtService.generarToken(usuario.getUsername());

        return new LoginResponse(
                token,
                usuario.getUsername(),
                usuario.getRol().name());
    }
}