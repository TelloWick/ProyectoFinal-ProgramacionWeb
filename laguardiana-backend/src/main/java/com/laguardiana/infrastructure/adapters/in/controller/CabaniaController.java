package com.laguardiana.infrastructure.adapters.in.controller;

import com.laguardiana.application.service.CabaniaService;
import com.laguardiana.domain.model.Cabania;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cabanias")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CabaniaController {

    private final CabaniaService cabaniaService;

    @GetMapping
    public List<Cabania> listar() {
        return cabaniaService.listar();
    }

    @GetMapping("/{id}")
    public Cabania buscarPorId(@PathVariable Long id) {
        return cabaniaService.buscarPorId(id);
    }

    @PostMapping
    public Cabania guardar(@RequestBody Cabania cabania) {
        return cabaniaService.guardar(cabania);
    }

    @PutMapping("/{id}")
    public Cabania actualizar(@PathVariable Long id, @RequestBody Cabania cabania) {
        return cabaniaService.actualizar(id, cabania);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        cabaniaService.eliminar(id);
    }
}