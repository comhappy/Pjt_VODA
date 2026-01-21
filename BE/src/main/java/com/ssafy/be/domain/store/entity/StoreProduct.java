package com.ssafy.be.domain.store.entity;

import com.ssafy.be.domain.product.entity.Product;
import com.ssafy.be.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "store_products")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class StoreProduct extends BaseEntity {

  @EmbeddedId
  private StoreProductId id = new StoreProductId();

  @MapsId("barcode")
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "barcode")
  private Product product;

  @MapsId("storeId")
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "store_id") // 명시적 snake_case
  private Store store;

  @Column(name = "count", nullable = false)
  private int count;
}
