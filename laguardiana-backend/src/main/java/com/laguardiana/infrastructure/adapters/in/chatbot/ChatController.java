package com.laguardiana.infrastructure.adapters.in.chatbot;

import com.laguardiana.infrastructure.adapters.in.chatbot.dto.ChatRequest;
import com.laguardiana.infrastructure.adapters.in.chatbot.dto.ChatResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final OllamaService ollamaService;

    @PostMapping
    public ChatResponse preguntar(@RequestBody ChatRequest request) {

        String respuesta = ollamaService.preguntar(request.getMensaje());

        return new ChatResponse(respuesta);

    }

}