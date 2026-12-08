package com.triptogether.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/viagens")
public class ViagemController {

    @GetMapping
    public List<Viagem> listarViagens() {
        return List.of(
                new Viagem(1L, "Rio de Janeiro", "Ana"),
                new Viagem(2L, "Curitiba", "Marina"),
                new Viagem(3L, "Florianópolis", "Nathiely")
        );
    }
}
