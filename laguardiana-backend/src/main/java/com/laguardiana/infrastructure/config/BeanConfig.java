package com.laguardiana.infrastructure.config;

import com.laguardiana.application.service.CabaniaService;
import com.laguardiana.application.service.ClienteService;
import com.laguardiana.application.service.DashboardService;
import com.laguardiana.application.service.ReservaService;
import com.laguardiana.domain.ports.out.CabaniaRepositoryPort;
import com.laguardiana.domain.ports.out.ClienteRepositoryPort;
import com.laguardiana.domain.ports.out.ReservaRepositoryPort;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class BeanConfig {

    @Bean
    public CabaniaService cabaniaService(CabaniaRepositoryPort cabaniaRepositoryPort) {
        return new CabaniaService(cabaniaRepositoryPort);
    }

    @Bean
    public ClienteService clienteService(ClienteRepositoryPort clienteRepositoryPort) {
        return new ClienteService(clienteRepositoryPort);
    }

    @Bean
    public ReservaService reservaService(ReservaRepositoryPort reservaRepositoryPort) {
        return new ReservaService(reservaRepositoryPort);
    }

    @Bean
    public DashboardService dashboardService(
            CabaniaRepositoryPort cabaniaRepositoryPort,
            ClienteRepositoryPort clienteRepositoryPort,
            ReservaRepositoryPort reservaRepositoryPort) {
        return new DashboardService(
                cabaniaRepositoryPort,
                clienteRepositoryPort,
                reservaRepositoryPort);
    }
}