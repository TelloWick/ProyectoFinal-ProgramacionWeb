package com.laguardiana.infrastructure.adapters.in.chatbot;

import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.laguardiana.application.service.DashboardService;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OllamaService {

        private final WebClient.Builder webClientBuilder;

        private final DashboardService dashboardService;

        public String preguntar(String mensaje) {

                WebClient webClient = webClientBuilder
                                .baseUrl("http://localhost:11434")
                                .build();

                Map<String, Object> body = new HashMap<>();

                body.put("model", "llama3.2:3b");
                Map<String, Long> dashboard = dashboardService.obtenerDashboard();

                String prompt = """
                                Eres el asistente inteligente del sistema La Guardiana.

                                Estado actual del sistema:

                                Total de cabañas: %d
                                Total de clientes: %d
                                Total de reservas: %d
                                Cabañas disponibles: %d
                                Cabañas ocupadas: %d
                                Reservas pendientes: %d

                                Información del sistema:

                                - Administra cabañas turísticas.
                                - Gestiona clientes.
                                - Gestiona reservas.
                                - Permite realizar Check-In y Check-Out.
                                - Está desarrollado con Spring Boot, React y MySQL.

                                Reglas:

                                - Usa las estadísticas anteriores cuando el usuario pregunte por el estado del sistema.
                                - Responde siempre en español.
                                - Sé amable y profesional.
                                - Si el usuario hace una pregunta que no está relacionada con el sistema, indícale amablemente que solo puedes ayudar con consultas de La Guardiana.

                                Pregunta del usuario:

                                %s
                                """
                                .formatted(
                                                dashboard.get("totalCabanias"),
                                                dashboard.get("totalClientes"),
                                                dashboard.get("totalReservas"),
                                                dashboard.get("cabaniasDisponibles"),
                                                dashboard.get("cabaniasOcupadas"),
                                                dashboard.get("reservasPendientes"),
                                                mensaje);
                body.put("prompt", prompt);
                body.put("stream", false);

                Map respuesta = webClient.post()
                                .uri("/api/generate")
                                .contentType(MediaType.APPLICATION_JSON)
                                .bodyValue(body)
                                .retrieve()
                                .bodyToMono(Map.class)
                                .block();

                return respuesta.get("response").toString();

        }

}