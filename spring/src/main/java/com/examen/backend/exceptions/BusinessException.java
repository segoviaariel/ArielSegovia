package com.examen.backend.exceptions;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class BusinessException extends RuntimeException {

    private final List<String> errores = new ArrayList<>();

    public BusinessException() {
        super();
    }

    public BusinessException(String message) {
        super(message);
    }

    public void addError(String error) {
        errores.add(error);
    }

    public List<String> getErrores() {
        return Collections.unmodifiableList(errores);
    }

    @Override
    public String getMessage() {
        if (!errores.isEmpty()) {
            return String.join(", ", errores);
        }
        return super.getMessage();
    }
}
