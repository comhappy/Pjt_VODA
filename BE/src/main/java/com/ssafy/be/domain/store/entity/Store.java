package com.ssafy.be.domain.store.entity;

import com.ssafy.be.domain.user.entity.User;
import com.ssafy.be.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalTime;

@Entity
@Table(name = "stores")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Store extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "store_id")
  private Long storeId;

  @Column(name = "name", nullable = false, length = 50)
  private String name;

  @Column(name = "location", nullable = false, length = 100)
  private String location;

  @Column(name = "greeting_msg")
  private String greetingMsg;

  @Column(name = "suspicious_msg")
  private String suspiciousMsg;

  @Column(name = "long_term_stay_msg")
  private String longTermStayMsg;

  @Column(name = "enable_realtime_alarm", nullable = false)
  private boolean enableRealtimeAlarm = true;

  @Column(name = "enable_customer_call", nullable = false)
  private boolean enableCustomerCall = false;

  @Column(name = "call_start_time")
  private LocalTime callStartTime;

  @Column(name = "call_end_time")
  private LocalTime callEndTime;

  @Column(name = "is_deleted", nullable = false)
  private boolean isDeleted = false;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;
}
