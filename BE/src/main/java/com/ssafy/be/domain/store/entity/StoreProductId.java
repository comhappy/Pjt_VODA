package com.ssafy.be.domain.store.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Embeddable
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
public class StoreProductId implements Serializable {
  @Column(name = "barcode")
  private String barcode;

  @Column(name = "store_id")
  private Long storeId;
}
