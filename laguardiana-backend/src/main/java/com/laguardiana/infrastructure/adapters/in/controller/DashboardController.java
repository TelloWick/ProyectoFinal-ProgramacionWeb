package com.laguardiana.infrastructure.adapters.in.controller;

import com.laguardiana.application.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public Map<String, Long> obtenerDashboard() {
        return dashboardService.obtenerDashboard();
    }
}