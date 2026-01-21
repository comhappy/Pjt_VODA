package com.ssafy.be.domain.event.entity;

import com.ssafy.be.domain.product.entity.Product;
import com.ssafy.be.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "ai_detection_items")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class AiDetectionItem extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "ai_detected_item_id")
  private Long aiDetectedItemId;

  @Column(name = "count", nullable = false)
  private int count;

  @Column(name = "ai_count", nullable = false)
  private int aiCount;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "barcode", nullable = false)
  private Product product;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "event_id", nullable = false)
  private Event event;
}
