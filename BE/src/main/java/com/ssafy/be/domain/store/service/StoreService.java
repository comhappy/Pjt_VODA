package com.ssafy.be.domain.store.service;

import com.ssafy.be.domain.store.dto.response.StoreSummaryResponse;
import com.ssafy.be.domain.store.entity.Store;
import com.ssafy.be.domain.store.repository.StoreRepository;
import com.ssafy.be.domain.video.repository.CameraRepository;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StoreService {

  private final StoreRepository storeRepository;
  private final CameraRepository cameraRepository;

  public List<StoreSummaryResponse> getMyStores(Long userId) {
    // 1. 점주가 소유한 점포 리스트 조회
    List<Store> stores = storeRepository.findAllByUser_UserId(userId);

    // 2. DTO 변환 (각 점포별 카메라 개수 조회 포함)
    return stores.stream()
        .map(store -> {
          Integer cameraCount = cameraRepository.countByStore_StoreId(store.getStoreId());
          return StoreSummaryResponse.of(store, cameraCount);
        })
        .collect(Collectors.toList());
  }

}
