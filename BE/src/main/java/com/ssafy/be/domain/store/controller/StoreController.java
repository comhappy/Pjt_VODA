package com.ssafy.be.domain.store.controller;

import com.ssafy.be.domain.store.dto.response.StoreSettingDetailResponse;
import com.ssafy.be.domain.store.dto.response.StoreSummaryResponse;
import com.ssafy.be.domain.store.service.StoreService;
import com.ssafy.be.global.common.template.ResTemplate;
import java.security.Principal;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/stores")
@RequiredArgsConstructor
public class StoreController {

  private final StoreService storeService;

  @GetMapping
  public ResTemplate<List<StoreSummaryResponse>> getMyStores(Principal principal) {
    // Principal에서 저장된 UserId(String)를 꺼내 Long으로 변환
    Long userId = Long.parseLong(principal.getName());
    List<StoreSummaryResponse> response = storeService.getMyStores(userId);
    return ResTemplate.success(HttpStatus.OK, "점포 목록 조회가 완료되었습니다.", response);
  }

  @GetMapping("/{storeId}/settings") // [cite: 103]
  public ResTemplate<StoreSettingDetailResponse> getStoreSettingDetail(
      @PathVariable Long storeId, // [cite: 118]
      Principal principal
  ) {
    Long userId = Long.parseLong(principal.getName());
    StoreSettingDetailResponse response = storeService.getStoreSettingDetail(userId, storeId);
    return ResTemplate.success(
        HttpStatus.OK,
        "점포 설정 및 목록 조회가 완료되었습니다.",
        response
    );
  }
}
