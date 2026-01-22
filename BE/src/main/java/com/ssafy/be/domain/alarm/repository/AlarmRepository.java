package com.ssafy.be.domain.alarm.repository;

import com.ssafy.be.domain.alarm.entity.Alarm;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AlarmRepository extends JpaRepository<Alarm, Long> {

    // 특정 점포의 알림 목록 (안 읽은거만, 최신순)
    List<Alarm> findByStore_StoreIdAndIsReadFalseOrderByCreatedAtDesc(Long storeId);

    // 안 읽은 알림 개수 카운트 (뱃지 표시용)
    long countByStore_StoreIdAndIsReadFalse(Long storeId);
}
