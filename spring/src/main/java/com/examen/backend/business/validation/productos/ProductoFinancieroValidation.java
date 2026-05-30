package com.examen.backend.business.validation.productos;

import com.examen.backend.business.validation.ValidationRules;
import com.examen.backend.dao.ProductoFinancieroDao;
import com.examen.backend.entities.ProductoFinanciero;
import com.examen.backend.exceptions.BusinessException;
import java.time.LocalDate;
import org.springframework.stereotype.Component;

@Component
public class ProductoFinancieroValidation {

    private static final String ERROR_ID_DUPLICADO = "El ID ya existe.";
    private static final String ERROR_FECHA_LIBERACION = "La fecha de liberacion debe ser igual o posterior a la fecha actual.";
    private static final String ERROR_FECHA_REVISION = "La fecha de revision debe ser exactamente un anio posterior a la fecha de liberacion.";

    private final ProductoFinancieroDao productoFinancieroDao;

    public ProductoFinancieroValidation(ProductoFinancieroDao productoFinancieroDao) {
        this.productoFinancieroDao = productoFinancieroDao;
    }

    public void validateCreate(ProductoFinanciero entity) {
        BusinessException businessException = new BusinessException();
        validateDates(entity, businessException);

        String id = ValidationRules.normalizeSpaces(entity.getId());
        if (id != null && productoFinancieroDao.existsById(id)) {
            businessException.addError(ERROR_ID_DUPLICADO);
        }

        if (!businessException.getErrores().isEmpty()) {
            throw businessException;
        }
    }

    public void validateUpdate(ProductoFinanciero entity) {
        BusinessException businessException = new BusinessException();
        validateDates(entity, businessException);

        if (!businessException.getErrores().isEmpty()) {
            throw businessException;
        }
    }

    private void validateDates(ProductoFinanciero entity, BusinessException businessException) {
        LocalDate releaseDate = entity.getDateRelease();
        LocalDate revisionDate = entity.getDateRevision();
        LocalDate today = LocalDate.now();

        if (releaseDate != null && releaseDate.isBefore(today)) {
            businessException.addError(ERROR_FECHA_LIBERACION);
        }

        if (releaseDate != null && revisionDate != null && !revisionDate.equals(releaseDate.plusYears(1))) {
            businessException.addError(ERROR_FECHA_REVISION);
        }
    }
}
