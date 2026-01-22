package com.ssafy.be.domain.store.service;

import com.ssafy.be.domain.store.dto.response.StoreSettingDetailResponse;
import com.ssafy.be.domain.store.dto.response.StoreSummaryResponse;
import com.ssafy.be.domain.store.entity.Store;
import com.ssafy.be.domain.store.exception.StoreAccessDeniedException;
import com.ssafy.be.domain.store.exception.StoreNotFoundException;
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

  @Transactional(readOnly = true)
  public StoreSettingDetailResponse getStoreSettingDetail(Long userId, Long storeId) {
    // 1. 상세 조회를 요청한 점포 정보 가져오기
    Store store = storeRepository.findById(storeId)
        .orElseThrow(() -> new StoreNotFoundException());

    // 2. 권한 확인 (본인의 점포인지 검증)
    if (!store.getUser().getUserId().equals(userId)) {
      throw new StoreAccessDeniedException();
    }

    // 3. 점주 소유 전체 점포 목록 가져오기
    List<StoreSummaryResponse> myStores = getMyStores(userId);

    // 4. DTO
    StoreSettingDetailResponse.CurrentStoreDetail currentDetail = StoreSettingDetailResponse.CurrentStoreDetail.builder()
        .name(store.getName())
        .location(store.getLocation())
        .greetingMsg(store.getGreetingMsg())
        .greetingVoiceUrl(store.getGreetingVoiceUrl())
        .suspiciousMsg(store.getSuspiciousMsg())
        .suspiciousVoiceUrl(store.getSuspiciousVoiceUrl())
        .longTermStayMsg(store.getLongTermStayMsg())
        .longTermStayVoiceUrl(store.getLongTermStayVoiceUrl())
        .enableRealtimeAlarm(store.isEnableRealtimeAlarm())
        .enableCustomerCall(store.isEnableCustomerCall())
        .callStartTime(store.getCallStartTime())
        .callEndTime(store.getCallEndTime())
        .build();

    return StoreSettingDetailResponse.builder()
        .currentStore(currentDetail)
        .myStores(myStores)
        .build();
  }
}
