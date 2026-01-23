package com.ssafy.be.domain.video.repository;

import com.ssafy.be.domain.video.entity.Camera;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CameraRepository extends JpaRepository<Camera, Long> {

    // 특정 점포의 카메라 목록 조회
    List<Camera> findByStore_StoreId(Long storeId);

    // 특정 점포의 카메라 개수 조회
    int countByStore_StoreId(Long storeId);
}
