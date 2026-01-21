package com.ssafy.be.domain.auth.repository;

import com.ssafy.be.domain.auth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // 로그인 시 이메일로 점주 찾기
    Optional<User> findByEmail(String email);

    // 이메일 중복 방지 감지용
    boolean existsByEmail(String email);
}
