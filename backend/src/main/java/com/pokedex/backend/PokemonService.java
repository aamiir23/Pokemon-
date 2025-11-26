package com.pokedex.backend;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.HttpClientErrorException;
import java.util.Map;

@Service
public class PokemonService {

    private final String POKEAPI_URL = "https://pokeapi.co/api/v2/pokemon/";
    private final RestTemplate restTemplate = new RestTemplate();

    // This annotation handles the Caching automatically!
    @Cacheable("pokemon") 
    public Map<String, Object> getPokemon(String name) {
        try {
            // System.out.println("Fetching from external API for: " + name); 
            // This calls the real internet API
            return restTemplate.getForObject(POKEAPI_URL + name.toLowerCase(), Map.class);
        } catch (HttpClientErrorException.NotFound e) {
            return null; 
        }
    }
}