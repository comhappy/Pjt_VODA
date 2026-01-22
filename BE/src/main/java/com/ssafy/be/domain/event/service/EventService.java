package com.ssafy.be.domain.event.service;

import com.ssafy.be.domain.event.dto.request.EventSearchRequest;
import com.ssafy.be.domain.event.dto.response.EventListResponse;
import com.ssafy.be.domain.event.entity.Event;
import com.ssafy.be.domain.event.entity.EventCategory;
import com.ssafy.be.domain.event.repository.EventRepository;
import com.ssafy.be.domain.store.entity.Store;
import com.ssafy.be.domain.store.exception.StoreAccessDeniedException;
import com.ssafy.be.domain.store.exception.StoreNotFoundException;
import com.ssafy.be.domain.store.repository.StoreRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Slice;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class EventService {

  private final EventRepository eventRepository;
  private final StoreRepository storeRepository;

  public EventListResponse getEvents(Long userId, Long storeId, EventSearchRequest request) {
    LocalDateTime start = request.getStartDate() != null ? request.getStartDate().atStartOfDay() : LocalDateTime.of(2000, 1, 1, 0, 0);
    LocalDateTime end = request.getEndDate() != null ? request.getEndDate().atTime(23, 59, 59) : LocalDateTime.now();
    EventCategory category = (request.getType() == null || "ALL".equals(request.getType())) ? null : EventCategory.valueOf(request.getType());

    // Pageable 생성
    PageRequest pageRequest = PageRequest.of(0, request.getSize());

    // 1. Slice로 데이터 조회
    Slice<Event> eventSlice = eventRepository.findEventsWithFilters(
        storeId, category, start, end, request.getLastEventId(), pageRequest
    );

    // 2. DTO 변환 및 Slice 메서드 활용
    List<EventListResponse.EventDetailResponse> eventDtos = eventSlice.getContent().stream()
        .map(this::mapToDto)
        .collect(Collectors.toList());

    return EventListResponse.builder()
        .hasNext(eventSlice.hasNext()) // Slice가 제공하는 hasNext() 사용
        .events(eventDtos)
        .build();
  }

  private EventListResponse.EventDetailResponse mapToDto(Event e) {
    return EventListResponse.EventDetailResponse.builder()
        .eventId(e.getEventId())
        .category(e.getCategory().name())
        .aiMessage(e.getAiMessage())
        .aiScore(e.getAiScore())
        .createdAt(e.getCreatedAt())
        .startOffset(e.getStartOffset())
        .endOffset(e.getEndOffset())
        .thumbnailUrl(e.getThumbnailUrl())
        .videoId(e.getVideo().getVideoId())
        .videoUrl(e.getVideo().getVideoUrl())
        .videoStartDateTime(e.getVideo().getStartDateTime())
        .duration(e.getVideo().getDuration())
        .build();
  }
}
