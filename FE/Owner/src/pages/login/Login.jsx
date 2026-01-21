import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Login.css'; // CSS 파일 임포트
import blue from '../../assets/blue.jpg'; // 이미지 임포트
import { useNavigate } from 'react-router-dom'; // 페이지 이동을 위해 추가

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // 페이지 이동 훅

  const handleSubmit = (e) => {
    e.preventDefault();

    // TODO: 실제 API 호출 로직 (이메일, 비밀번호 검증)
    console.log("로그인 시도");

    // 임시로 대시보드로 이동시키기
    navigate('/dashboard');
  }

  return (
    <div className="page-wrapper">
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

          <form className="login-form" onSubmit={handleSubmit}>
            {/* 이메일 입력 */}
            <div className="input-group">
              <label className="floating-label">Email</label>
              <input 
                type="email" 
                placeholder="example@voda.com" 
                className="input-field"
                required
              />
            </div>

            {/* 비밀번호 입력 */}
            <div className="input-group">
              <label className="floating-label">비밀번호</label>
              <div className="password-wrapper">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="영문, 숫자, 특수문자 포함 8자 이상"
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