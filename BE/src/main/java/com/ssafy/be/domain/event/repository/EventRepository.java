package com.ssafy.be.domain.event.repository;

import com.ssafy.be.domain.event.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    // 특정 점포의 사건 목록 (최신순)
    List<Event> findByStore_StoreIdOrderByCreatedAtDesc(Long storeId);

    // 날짜별 조회 등에 사용
    List<Event> findByStore_StoreIdAndCreatedAtBetween(Long storeId, LocalDateTime start, LocalDateTime end);
}
