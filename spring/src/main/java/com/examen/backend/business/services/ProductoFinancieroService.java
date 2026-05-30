package com.examen.backend.business.services;

import com.examen.backend.business.validation.ValidationRules;
import com.examen.backend.business.validation.productos.ProductoFinancieroValidation;
import com.examen.backend.dao.ProductoFinancieroDao;
import com.examen.backend.dto.productos.ProductoFinancieroCreateRequest;
import com.examen.backend.dto.productos.ProductoFinancieroResponse;
import com.examen.backend.dto.productos.ProductoFinancieroUpdateRequest;
import com.examen.backend.entities.ProductoFinanciero;
import com.examen.backend.exceptions.ResourceNotFoundException;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductoFinancieroService {

    private static final String NOT_FOUND_MESSAGE = "No existe un producto con ese identificador";

    private final ProductoFinancieroDao productoFinancieroDao;
    private final ProductoFinancieroValidation productoFinancieroValidation;

    public ProductoFinancieroService(
        ProductoFinancieroDao productoFinancieroDao,
        ProductoFinancieroValidation productoFinancieroValidation
    ) {
        this.productoFinancieroDao = productoFinancieroDao;
        this.productoFinancieroValidation = productoFinancieroValidation;
    }

    @Transactional(readOnly = true)
    public List<ProductoFinancieroResponse> findAll() {
        return productoFinancieroDao.findAllByOrderByNameAsc().stream()
            .map(this::toResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public boolean existsById(String id) {
        return productoFinancieroDao.existsById(normalize(id));
    }

    @Transactional
    public void create(ProductoFinancieroCreateRequest request) {
        ProductoFinanciero entity = new ProductoFinanciero();
        entity.setId(normalize(request.id()));
        applyRequest(entity, request.name(), request.description(), request.logo(), request.dateRelease(), request.dateRevision());
        productoFinancieroValidation.validateCreate(entity);
        productoFinancieroDao.save(entity);
    }

    @Transactional
    public void update(String id, ProductoFinancieroUpdateRequest request) {
        ProductoFinanciero entity = productoFinancieroDao.findById(normalize(id))
            .orElseThrow(() -> new ResourceNotFoundException(NOT_FOUND_MESSAGE));

        applyRequest(entity, request.name(), request.description(), request.logo(), request.dateRelease(), request.dateRevision());
        productoFinancieroValidation.validateUpdate(entity);
        productoFinancieroDao.save(entity);
    }

    @Transactional
    public void delete(String id) {
        ProductoFinanciero entity = productoFinancieroDao.findById(normalize(id))
            .orElseThrow(() -> new ResourceNotFoundException(NOT_FOUND_MESSAGE));
        productoFinancieroDao.delete(entity);
    }

    private void applyRequest(
        ProductoFinanciero entity,
        String name,
        String description,
        String logo,
        java.time.LocalDate dateRelease,
        java.time.LocalDate dateRevision
    ) {
        entity.setName(normalize(name));
        entity.setDescription(normalize(description));
        entity.setLogo(normalize(logo));
        entity.setDateRelease(dateRelease);
        entity.setDateRevision(dateRevision);
    }

    private ProductoFinancieroResponse toResponse(ProductoFinanciero entity) {
        return new ProductoFinancieroResponse(
            entity.getId(),
            entity.getName(),
            entity.getDescription(),
            entity.getLogo(),
            entity.getDateRelease(),
            entity.getDateRevision()
        );
    }

    private String normalize(String value) {
        return ValidationRules.normalizeSpaces(value);
    }
}
