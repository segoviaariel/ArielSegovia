package com.examen.backend.dto.productos;

import java.util.List;

public record ProductoFinancieroListResponse(
    List<ProductoFinancieroResponse> data
) {
}
