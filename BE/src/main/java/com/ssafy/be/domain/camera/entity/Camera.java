package com.ssafy.be.domain.camera.entity;

import com.ssafy.be.domain.store.entity.Store;
import com.ssafy.be.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "cameras")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Camera extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long cameraId;

  @Column(nullable = false, length = 50)
  private String cameraName;

  @Column(length = 255)
  private String url;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "store_id", nullable = false)
  private Store store;

  @Builder
  private Camera(String cameraName, String url, Store store) {
    this.cameraName = cameraName;
    this.url = url;
    this.store = store;
  }

  public static Camera of(Store store, String cameraName, String url) {
    return Camera.builder()
        .store(store)
        .cameraName(cameraName)
        .url(url)
        .build();
  }
}