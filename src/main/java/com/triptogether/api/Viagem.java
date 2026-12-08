package com.triptogether.api;

public class Viagem {
    private final Long id;
    private final String destino;
    private final String viajante;

    public Viagem(Long id, String destino, String viajante) {
        this.id = id;
        this.destino = destino;
        this.viajante = viajante;
    }

    public Long getId() {
        return id;
    }

    public String getDestino() {
        return destino;
    }

    public String getViajante() {
        return viajante;
    }
}
