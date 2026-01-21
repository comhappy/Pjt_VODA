package com.ssafy.be.domain.user.entity;

import com.ssafy.be.domain.store.entity.Store;
import com.ssafy.be.global.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Builder
@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class User extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "user_id")
  private Long userId;

  @Column(name = "email", nullable = false)
  private String email;

  @Column(name = "password", nullable = false)
  private String password;

  @Column(name = "name", nullable = false, length = 50)
  private String name;

  @Column(name = "phone_number", nullable = false, length = 20)
  private String phoneNumber;

  @Column(name = "service_agree", nullable = false)
  private boolean serviceAgree = false;

  @Column(name = "personal_info_agree", nullable = false)
  private boolean personalInfoAgree = false;

  @OneToMany(mappedBy = "user")
  private List<Store> stores = new ArrayList<>();

  @Column(name = "refresh_token", length = 500)
  private String refreshToken;

  public void updateRefreshToken(String refreshToken) {
    this.refreshToken = refreshToken;
  }
}
