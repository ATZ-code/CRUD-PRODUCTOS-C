package com.tienda.backendproductos.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.tienda.backendproductos.model.Producto;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

}