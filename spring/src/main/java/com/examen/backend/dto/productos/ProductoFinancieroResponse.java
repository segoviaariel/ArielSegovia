package com.examen.backend.dto.productos;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDate;

public record ProductoFinancieroResponse(
    String id,
    String name,
    String description,
    String logo,
    @JsonProperty("date_release")
    LocalDate dateRelease,
    @JsonProperty("date_revision")
    LocalDate dateRevision
) {
}
