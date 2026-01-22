package com.ssafy.be.domain.event.repository;

import com.ssafy.be.domain.event.entity.Event;
import com.ssafy.be.domain.event.entity.EventCategory;
import com.ssafy.be.domain.store.entity.Store;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface EventRepository extends JpaRepository<Event, Long> {

  // 특정 점포의 사건 목록 (최신순)
  List<Event> findByStore_StoreIdOrderByCreatedAtDesc(Long storeId);

  // 날짜별 조회 등에 사용
  List<Event> findByStore_StoreIdAndCreatedAtBetween(Long storeId, LocalDateTime start, LocalDateTime end);

  @Query("SELECT e FROM Event e JOIN FETCH e.video v " +
      "WHERE e.store.storeId = :storeId " +
      "AND (:category IS NULL OR e.category = :category) " +
      "AND (e.createdAt BETWEEN :start AND :end) " +
      "AND (:lastEventId IS NULL OR e.eventId < :lastEventId) " +
      "ORDER BY e.eventId DESC")
  Slice<Event> findEventsWithFilters(
      @Param("storeId") Long storeId,
      @Param("category") EventCategory category,
      @Param("start") LocalDateTime start,
      @Param("end") LocalDateTime end,
      @Param("lastEventId") Long lastEventId,
      Pageable pageable
  );

  @Query("SELECT e.category, COUNT(e) FROM Event e " +
      "WHERE e.store.storeId = :storeId " +
      "AND e.createdAt BETWEEN :start AND :end " +
      "GROUP BY e.category")
  List<Object[]> findStatsByStore(
      @Param("storeId") Long storeId,
      @Param("start") LocalDateTime start,
      @Param("end") LocalDateTime end
  );
}
