import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Login.css'; // CSS 파일 임포트
import blue from '../../assets/blue.jpg'; // 이미지 임포트
import { useNavigate } from 'react-router-dom'; // 페이지 이동을 위해 추가

const Login = () => {
  // 입력값과 에러 메시지를 관리할 State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // 페이지 이동 훅

  // 이메일 유효성 검사 함수
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // 폼 제출 핸들러
  const handleSubmit = (e) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");

    let isValid = true;

    if (!email) {
      setEmailError("이메일을 입력해주세요.");
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError("올바른 이메일 형식이 아닙니다.");
      isValid = false;
    }

    if (!password) {
      setPasswordError("비밀번호를 입력해주세요.");
      isValid = false;
    } else if (password.length < 8) {
      setPasswordError("비밀번호는 최소 8자 이상이어야 합니다.");
      isValid = false;
    }

    if (isValid) {
      navigate("/dashboard");
    }
  }

  return (
    <div className="login-page page-wrapper">
      <div className="main-container">

        {/* 좌측 이미지 섹션 */}
        <div className="image-section">
          <div className="inner-image-box">
            <img
              src={blue}
              alt="Background"
            />
          </div>
        </div>

        {/* 우측 폼 섹션 */}
        <div className="form-section">
          <header className="logo-area">
            <div className="logo-icon">☀️</div>
            <span className="logo-text">VODA</span>
          </header>

          <div className="form-header">
            <h1>로그인</h1>
            <p>반갑습니다! 오늘도 안전한 하루 보내세요.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            {/* 이메일 입력 */}
            <div className={`input-group ${emailError ? 'error' : ''}`}>
              <label className="floating-label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@voda.com"
                className="input-field"
              />

              {/* 에러 문구 노출 */}
              {emailError && <span className="error-text">{emailError}</span>}
            </div>

            {/* 비밀번호 입력 */}
            <div className={`input-group ${passwordError ? 'error' : ''}`}>
              <label className="floating-label">비밀번호</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호를 입력하세요."
                  className="input-field"
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* 에러 문구 노출 */}
              {passwordError && <span className="error-text">{passwordError}</span>}
            </div>

            {/* 체크박스 */}
            <div className="checkbox-group">
              <input type="checkbox" id="keep-login" />
              <label htmlFor="keep-login">로그인 유지</label>
            </div>

            {/* 버튼 */}
            <button type="submit" className="submit-btn">로그인</button>

            {/* 하단 텍스트 */}
            <div className="form-footer">
              아직 회원이 아니신가요? <a href="/signup">회원가입</a>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;