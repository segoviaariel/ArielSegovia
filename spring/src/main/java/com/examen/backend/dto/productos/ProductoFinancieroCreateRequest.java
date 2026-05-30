package com.examen.backend.dto.productos;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record ProductoFinancieroCreateRequest(
    @NotBlank
    @Size(min = 3, max = 10)
    String id,
    @NotBlank
    @Size(min = 5, max = 100)
    String name,
    @NotBlank
    @Size(min = 10, max = 200)
    String description,
    @NotBlank
    String logo,
    @NotNull
    @JsonProperty("date_release")
    LocalDate dateRelease,
    @NotNull
    @JsonProperty("date_revision")
    LocalDate dateRevision
) {
}
