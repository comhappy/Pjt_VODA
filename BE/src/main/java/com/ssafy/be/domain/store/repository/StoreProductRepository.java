package com.ssafy.be.domain.store.repository;

import com.ssafy.be.domain.store.entity.StoreProduct;
import com.ssafy.be.domain.store.entity.StoreProductId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StoreProductRepository extends JpaRepository<StoreProduct, StoreProductId> {

    // 특정 점포의 모든 재고 조회
    List<StoreProduct> findByStore_StoreId(Long storeId);

    // 특정 점포의 특정 상품 재고 조회 (바코드 기준)
    Optional<StoreProduct> findByStore_StoreIdAndProduct_Barcode(Long storeId, String barcode);
}
