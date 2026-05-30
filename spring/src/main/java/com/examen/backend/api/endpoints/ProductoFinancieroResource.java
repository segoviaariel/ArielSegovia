package com.examen.backend.api.endpoints;

import com.examen.backend.business.services.ProductoFinancieroService;
import com.examen.backend.dto.productos.MessageResponse;
import com.examen.backend.dto.productos.ProductoFinancieroCreateRequest;
import com.examen.backend.dto.productos.ProductoFinancieroListResponse;
import com.examen.backend.dto.productos.ProductoFinancieroUpdateRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/bp/products")
public class ProductoFinancieroResource {

    private final ProductoFinancieroService productoFinancieroService;

    public ProductoFinancieroResource(ProductoFinancieroService productoFinancieroService) {
        this.productoFinancieroService = productoFinancieroService;
    }

    @GetMapping
    public ProductoFinancieroListResponse findAll() {
        return new ProductoFinancieroListResponse(productoFinancieroService.findAll());
    }

    @GetMapping("/verification/{id}")
    public boolean existsById(@PathVariable String id) {
        return productoFinancieroService.existsById(id);
    }

    @PostMapping
    public ResponseEntity<MessageResponse> create(@Valid @RequestBody ProductoFinancieroCreateRequest request) {
        productoFinancieroService.create(request);
        return ResponseEntity.ok(new MessageResponse("Producto agregado exitosamente"));
    }

    @PutMapping("/{id}")
    public MessageResponse update(
        @PathVariable String id,
        @Valid @RequestBody ProductoFinancieroUpdateRequest request
    ) {
        productoFinancieroService.update(id, request);
        return new MessageResponse("Producto actualizado exitosamente");
    }

    @DeleteMapping("/{id}")
    public MessageResponse delete(@PathVariable String id) {
        productoFinancieroService.delete(id);
        return new MessageResponse("Producto eliminado exitosamente");
    }
}
