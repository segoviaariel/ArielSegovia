package com.examen.backend.business.validation;

public final class ValidationRules {

    private ValidationRules() {
    }

    public static String normalizeSpaces(String value) {
        return value == null ? null : value.trim().replaceAll("\\s+", " ");
    }
}
