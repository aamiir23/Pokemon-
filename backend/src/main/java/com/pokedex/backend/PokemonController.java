package com.pokedex.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/pokemon") // This defines the URL path
@CrossOrigin(origins = "*") // This allows the Frontend to connect later
public class PokemonController {

    @Autowired
    private PokemonService service;

    @GetMapping("/{name}")
    public ResponseEntity<Map<String, Object>> getPokemon(@PathVariable String name) {
        Map<String, Object> data = service.getPokemon(name);

        if (data != null) {
            return ResponseEntity.ok(data);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}