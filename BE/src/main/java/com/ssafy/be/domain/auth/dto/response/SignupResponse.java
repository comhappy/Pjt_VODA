package com.ssafy.be.domain.auth.dto.response;

import com.ssafy.be.domain.user.entity.User;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class SignupResponse {

  private String accessToken;
  private String refreshToken;
  private String email;
  private String name;

  public static SignupResponse of(User user, String accessToken, String refreshToken) {
    return SignupResponse.builder()
        .email(user.getEmail())
        .name(user.getName())
        .accessToken(accessToken)
        .refreshToken(refreshToken)
        .build();
  }
}
