package com.ssafy.be.domain.camera.service;

import com.ssafy.be.domain.camera.dto.request.CameraRegisterRequest;
import com.ssafy.be.domain.camera.dto.response.CameraListResponse;
import com.ssafy.be.domain.camera.entity.Camera;
import com.ssafy.be.domain.camera.repository.CameraRepository;
import com.ssafy.be.domain.store.entity.Store;
import com.ssafy.be.domain.store.exception.StoreAccessDeniedException;
import com.ssafy.be.domain.store.exception.StoreNotFoundException;
import com.ssafy.be.domain.store.repository.StoreRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CameraService {

  private final CameraRepository cameraRepository;
  private final StoreRepository storeRepository;

  /**
   * 카메라 등록
   */
  @Transactional
  public Long registerCamera(Long userId, CameraRegisterRequest request) {
    Store store = validateStoreAndAccess(request.getStoreId(), userId);

    Camera camera = Camera.of(store, request.getCameraName(), request.getUrl());
    cameraRepository.save(camera);

    return camera.getCameraId();
  }

  /**
   * 카메라 목록 조회
   */
  public List<CameraListResponse> getCameras(Long userId, Long storeId) {
    validateStoreAndAccess(storeId, userId);

    return cameraRepository.findAllByStore_StoreId(storeId).stream()
        .map(CameraListResponse::of)
        .collect(Collectors.toList());
  }

  // 공통 검증 로직
  private Store validateStoreAndAccess(Long storeId, Long userId) {
    Store store = storeRepository.findById(storeId)
        .orElseThrow(() -> new StoreNotFoundException());

    if (!store.getUser().getUserId().equals(userId)) {
      throw new StoreAccessDeniedException();
    }
    return store;
  }
}