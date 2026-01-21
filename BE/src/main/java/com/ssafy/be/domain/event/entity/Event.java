package com.ssafy.be.domain.event.entity;

import com.ssafy.be.domain.store.entity.Store;
import com.ssafy.be.domain.video.entity.Video;
import com.ssafy.be.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "events") // 예약어 방지
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Event extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "event_id")
  private Long eventId;

  @Enumerated(EnumType.STRING)
  @Column(name = "category", nullable = false)
  private EventCategory category = EventCategory.NORMAL;

  @Column(name = "ai_message", nullable = false, length = 500)
  private String aiMessage;

  @Column(name = "ai_score", nullable = false)
  private int aiScore;

  @Column(name = "start_offset", nullable = false)
  private int startOffset;

  @Column(name = "end_offset", nullable = false)
  private int endOffset;

  @Column(name = "thumbnail_url")
  private String thumbnailUrl;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "store_id", nullable = false)
  private Store store;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "video_id", nullable = false)
  private Video video;
}
