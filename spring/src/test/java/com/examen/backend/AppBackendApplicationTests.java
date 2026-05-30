package com.examen.backend;

import com.examen.backend.business.services.ProductoFinancieroService;
import com.examen.backend.dto.productos.ProductoFinancieroCreateRequest;
import com.examen.backend.dto.productos.ProductoFinancieroResponse;
import com.examen.backend.dto.productos.ProductoFinancieroUpdateRequest;
import com.examen.backend.exceptions.BusinessException;
import com.examen.backend.exceptions.ResourceNotFoundException;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
@Transactional
class AppBackendApplicationTests {

    @Autowired
    private ProductoFinancieroService productoFinancieroService;

    @Test
    void findAllShouldReturnSeedProducts() {
        List<ProductoFinancieroResponse> products = productoFinancieroService.findAll();

        assertFalse(products.isEmpty());
        assertTrue(products.stream().anyMatch(product -> product.id().equals("trj-crd")));
    }

    @Test
    void createFinancialProductShouldPersistAndDelete() {
        LocalDate releaseDate = LocalDate.now().plusDays(10);
        String productId = "cta-tst";

        productoFinancieroService.create(new ProductoFinancieroCreateRequest(
            productId,
            "Cuenta Test",
            "Producto financiero de prueba",
            "https://placehold.co/96x96",
            releaseDate,
            releaseDate.plusYears(1)
        ));

        assertTrue(productoFinancieroService.existsById(productId));

        productoFinancieroService.delete(productId);

        assertFalse(productoFinancieroService.existsById(productId));
    }

    @Test
    void updateFinancialProductShouldChangeEditableFields() {
        LocalDate releaseDate = LocalDate.now().plusDays(20);

        productoFinancieroService.update("cta-ah", new ProductoFinancieroUpdateRequest(
            "Cuenta Actualizada",
            "Producto financiero actualizado",
            "https://placehold.co/96x96?text=UP",
            releaseDate,
            releaseDate.plusYears(1)
        ));

        ProductoFinancieroResponse updated = productoFinancieroService.findAll().stream()
            .filter(product -> product.id().equals("cta-ah"))
            .findFirst()
            .orElseThrow();

        assertEquals("Cuenta Actualizada", updated.name());
        assertEquals(releaseDate.plusYears(1), updated.dateRevision());
    }

    @Test
    void createFinancialProductShouldFailWhenIdAlreadyExists() {
        LocalDate releaseDate = LocalDate.now().plusDays(10);

        BusinessException exception = assertThrows(
            BusinessException.class,
            () -> productoFinancieroService.create(new ProductoFinancieroCreateRequest(
                "trj-crd",
                "Tarjeta Nueva",
                "Producto financiero duplicado",
                "https://placehold.co/96x96",
                releaseDate,
                releaseDate.plusYears(1)
            ))
        );

        assertBusinessError(exception, "El ID ya existe.");
    }

    @Test
    void createFinancialProductShouldFailWhenReleaseDateIsBeforeToday() {
        LocalDate releaseDate = LocalDate.now().minusDays(1);

        BusinessException exception = assertThrows(
            BusinessException.class,
            () -> productoFinancieroService.create(new ProductoFinancieroCreateRequest(
                "old-prod",
                "Producto Viejo",
                "Producto financiero con fecha pasada",
                "https://placehold.co/96x96",
                releaseDate,
                releaseDate.plusYears(1)
            ))
        );

        assertBusinessError(exception, "La fecha de liberacion debe ser igual o posterior a la fecha actual.");
    }

    @Test
    void updateFinancialProductShouldFailWhenRevisionDateIsNotOneYearAfterReleaseDate() {
        LocalDate releaseDate = LocalDate.now().plusDays(20);

        BusinessException exception = assertThrows(
            BusinessException.class,
            () -> productoFinancieroService.update("cta-ah", new ProductoFinancieroUpdateRequest(
                "Cuenta Actualizada",
                "Producto financiero actualizado",
                "https://placehold.co/96x96",
                releaseDate,
                releaseDate.plusYears(2)
            ))
        );

        assertBusinessError(exception, "La fecha de revision debe ser exactamente un anio posterior a la fecha de liberacion.");
    }

    @Test
    void deleteFinancialProductShouldFailWhenProductDoesNotExist() {
        assertThrows(ResourceNotFoundException.class, () -> productoFinancieroService.delete("no-existe"));
    }

    private void assertBusinessError(BusinessException exception, String expectedError) {
        assertTrue(
            exception.getErrores().contains(expectedError),
            () -> "Errores recibidos: " + exception.getErrores()
        );
    }
}
