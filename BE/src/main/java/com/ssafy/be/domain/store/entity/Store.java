package com.ssafy.be.domain.store.entity;

import com.ssafy.be.domain.user.entity.User;
import com.ssafy.be.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalTime;

@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Store extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long storeId;

    @Column(nullable = false, length = 50)
    private String name;

    @Column(nullable = false, length = 100)
    private String location;
    private String greetingMsg;
    private String suspiciousMsg;
    private String longTermStayMsg;

    @Column(nullable = false)
    private boolean enableRealtimeAlarm = true;

    @Column(nullable = false)
    private boolean enableCustomerCall = false;

    private LocalTime callStartTime;
    private LocalTime callEndTime;

    @Column(nullable = false)
    private boolean isDeleted = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "userId", nullable = false)
    private User user;
}
