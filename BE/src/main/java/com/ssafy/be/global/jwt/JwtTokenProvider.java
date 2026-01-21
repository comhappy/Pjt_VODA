package com.ssafy.be.global.jwt;

import com.ssafy.be.domain.auth.exception.InvalidTokenException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;

@Component
public class JwtTokenProvider {
  private static final String TOKEN_TYPE = "Bearer";

  private final SecretKey key;
  private final Duration accessTokenExpiration;
  private final Duration refreshTokenExpiration;

  public JwtTokenProvider(
      @Value("${jwt.secret}") String secret,
      @Value("${jwt.access-token-expire-time}") Duration accessExpiration,
      @Value("${jwt.refresh-token-expire-time}") Duration refreshExpiration
  ) {
    this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    this.accessTokenExpiration = accessExpiration;
    this.refreshTokenExpiration = refreshExpiration;
  }

  public String createAccessToken(String email) {
    return createToken(email, accessTokenExpiration);
  }

  public String createRefreshToken() {
    return createToken("", refreshTokenExpiration);
  }

  // 토큰 유효성 검사
  public boolean validateToken(String token) {
    try {
      Jwts.parser()
          .verifyWith(key)
          .build()
          .parseSignedClaims(token);
      return true;
    } catch (io.jsonwebtoken.ExpiredJwtException e) {
      // 1. 기간 만료
      throw new InvalidTokenException();
    } catch (io.jsonwebtoken.security.SignatureException e) {
      // 2. 서명 오류 (조작 가능성)
      throw new InvalidTokenException("토큰 서명이 올바르지 않습니다.");
    } catch (io.jsonwebtoken.MalformedJwtException e) {
      // 3. 형식 오류
      throw new InvalidTokenException("올바르지 않은 토큰 형식입니다.");
    } catch (Exception e) {
      // 4. 기타 모든 인증 관련 오류
      throw new InvalidTokenException("인증 토큰 검증에 실패했습니다.");
    }
  }

  // 토큰에서 이메일 추출
  public String getEmail(String token) {
    return Jwts.parser()
        .verifyWith(key)
        .build()
        .parseSignedClaims(token)
        .getPayload()
        .getSubject();
  }

  // 토큰 생성 공통 메서드
  private String createToken(String email, Duration expireTime) {
    Instant now = Instant.now();
    Instant expiration = now.plus(expireTime);

    return Jwts.builder()
        .subject(email)
        .issuedAt(Date.from(now))
        .expiration(Date.from(expiration))
        .signWith(key)
        .compact();
  }
}
