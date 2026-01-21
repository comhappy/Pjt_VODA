package com.ssafy.be.domain.product.repository;

import com.ssafy.be.domain.product.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, String> {
}
