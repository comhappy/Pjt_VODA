package com.ssafy.be.domain.event.dto.response;

import java.time.LocalDateTime;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class EventListResponse {
  private boolean hasNext;
  private List<EventDetailResponse> events;

  @Getter
  @Builder
  public static class EventDetailResponse {
    private Long eventId;
    private String category;
    private String aiMessage;
    private Integer aiScore;
    private LocalDateTime createdAt;
    private Integer startOffset;
    private Integer endOffset;
    private String thumbnailUrl;
    private Long videoId;
    private String videoUrl;
    private LocalDateTime videoStartDateTime;
    private Integer duration;
  }
}