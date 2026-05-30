package com.examen.backend.dto;

import java.time.Instant;

public record ApiErrorResponse(
    Instant timestamp,
    int status,
    String code,
    String message,
    String path
) {
}

