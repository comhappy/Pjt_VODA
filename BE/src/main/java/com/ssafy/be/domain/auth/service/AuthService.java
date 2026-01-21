package com.ssafy.be.domain.auth.service;

import com.ssafy.be.domain.auth.dto.request.SignupRequest;
import com.ssafy.be.domain.auth.dto.response.SignupResponse;
import com.ssafy.be.domain.auth.entity.User;
import com.ssafy.be.domain.auth.exception.EmailDuplicateException;
import com.ssafy.be.domain.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthService {
  private final UserRepository userRepository;
  // private final PasswordEncoder passwordEncoder;

  /**
   * 점주 회원가입을 처리합니다.
   * 이메일 중복 여부를 확인하고, 비밀번호를 암호화하여 DB에 저장합니다.
   *
   * @param request 회원가입 요청 정보가 담긴 DTO (이메일, 비밀번호, 이름 등)
   * @return 생성된 회원의 고유 ID (userId)
   * @throws EmailDuplicateException 이미 존재하는 이메일로 가입을 시도할 경우 발생 (409 Conflict)
   */
  @Transactional
  public SignupResponse signup(SignupRequest request) {
    // 1. 중복 이메일 검증
    if (userRepository.existsByEmail(request.getEmail())) {
      throw new EmailDuplicateException();
    }

    // 2. 비밀번호 암호화
    // TODO: 추후 Security 적용 시 활성화
    // String encodedPassword = passwordEncoder.encode(request.getPassword());
    String encodedPassword = request.getPassword();

    // 3. Entity 변환 후 저장
    User user = request.toEntity(encodedPassword);
    User savedUser = userRepository.save(user);
    String accessToken = "dummy_access_token";
    String refreshToken = "dummy_refresh_token";
    return SignupResponse.of(savedUser, accessToken, refreshToken);
  }
}
