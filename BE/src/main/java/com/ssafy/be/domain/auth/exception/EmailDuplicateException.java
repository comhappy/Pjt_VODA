package com.ssafy.be.domain.auth.exception;

public class EmailDuplicateException extends RuntimeException {

  // 기본 메시지
  public EmailDuplicateException() {
    super("이미 사용 중인 이메일입니다.");
  }

  public EmailDuplicateException(String message) {
    super(message);
  }
}
