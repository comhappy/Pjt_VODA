package com.ssafy.be.domain.event.dto.response;

import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class EventSearchResponse {
  private boolean hasNext;
  private List<EventDetailResponse> events;
}