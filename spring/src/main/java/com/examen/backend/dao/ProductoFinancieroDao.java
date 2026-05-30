package com.examen.backend.dao;

import com.examen.backend.entities.ProductoFinanciero;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
public class ProductoFinancieroDao {

    @PersistenceContext
    private EntityManager entityManager;

    public List<ProductoFinanciero> findAllByOrderByNameAsc() {
        return entityManager
            .createQuery("SELECT producto FROM ProductoFinanciero producto ORDER BY producto.name ASC", ProductoFinanciero.class)
            .getResultList();
    }

    public Optional<ProductoFinanciero> findById(String id) {
        return Optional.ofNullable(entityManager.find(ProductoFinanciero.class, id));
    }

    public boolean existsById(String id) {
        return id != null && entityManager.find(ProductoFinanciero.class, id) != null;
    }

    public ProductoFinanciero save(ProductoFinanciero entity) {
        if (entityManager.contains(entity) || existsById(entity.getId())) {
            return entityManager.merge(entity);
        }

        entityManager.persist(entity);
        return entity;
    }

    public void delete(ProductoFinanciero entity) {
        ProductoFinanciero managedEntity = entityManager.contains(entity) ? entity : entityManager.merge(entity);
        entityManager.remove(managedEntity);
    }
}
