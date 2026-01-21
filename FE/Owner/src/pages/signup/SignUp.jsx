import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle } from 'lucide-react'; // CheckCircle 추가
import './Signup.css';
import blue from '../../assets/blue.jpg';

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 폼 데이터 상태 관리
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
  });

  const [errors, setErrors] = useState({});
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
    all: false,
  });

  // [수정] 누락되었던 중복 확인 관련 상태 선언 추가
  const [isEmailVerified, setIsEmailVerified] = useState(false); 
  const [isChecking, setIsChecking] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // 이메일 수정 시 다시 중복 확인을 하도록 초기화
    if (name === 'email') {
      setIsEmailVerified(false);
    }
  };

  const handleDuplicateCheck = () => {
    if (!formData.email || !formData.email.includes('@')) {
      setErrors(prev => ({ ...prev, email: "유효한 이메일을 입력해 주세요." }));
      return;
    }

    setIsChecking(true);

    // DB가 없는 상태를 고려한 시뮬레이션
    setTimeout(() => {
      const takenEmails = "test@test.com"; // 예시로 이미 사용 중인 이메일
      if (takenEmails.includes(formData.email)) {
        setErrors(prev => ({ ...prev, email: "이미 사용 중인 이메일입니다." }));
        setIsEmailVerified(false);
      } else {
        setErrors(prev => ({ ...prev, email: "" }));
        setIsEmailVerified(true);
        alert("사용 가능한 이메일입니다.");
      }
      setIsChecking(false);
    }, 800);
  };

  const handleCheck = (name) => {
    if (name === 'all') {
      const nextAll = !agreements.all;
      setAgreements({ terms: nextAll, privacy: nextAll, all: nextAll });
    } else {
      const nextAgreements = { ...agreements, [name]: !agreements[name] };
      nextAgreements.all = nextAgreements.terms && nextAgreements.privacy;
      setAgreements(nextAgreements);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // 중복 확인 여부 검사 추가
    if (!isEmailVerified) {
      newErrors.email = "이메일 중복 확인이 필요합니다.";
    }

    if (!formData.email) {
      newErrors.email = "이메일을 입력해주세요.";
    } else if (!formData.email.includes('@')) {
      newErrors.email = "올바른 이메일 형식이 아닙니다.";
    }

    if (!formData.password) {
      newErrors.password = "비밀번호를 입력해주세요.";
    } else if (formData.password.length < 8) {
      newErrors.password = "8자 이상 입력해주세요.";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "비밀번호가 일치하지 않습니다.";
    }

    if (!formData.name) {
      newErrors.name = "이름을 입력해주세요.";
    }

    if (!formData.phone) {
      newErrors.phone = "전화번호를 입력해주세요.";
    }

    if (!agreements.terms || !agreements.privacy) {
      newErrors.agreements = "필수 약관에 동의해주세요.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userEmail', formData.email);
      localStorage.setItem('userName', formData.name);
      navigate('/dashboard');
    }
  };

  return (
    <div className="signup-page page-wrapper">
      <div className="main-container">
        <div className="image-section">
          <div className="inner-image-box">
            <img src={blue} alt="Background" />
          </div>
        </div>

        <div className="form-section">
          <header className="logo-area">
            <div className="logo-icon">☀️</div>
            <span className="logo-text">VODA</span>
          </header>

          <div className="form-header">
            <h1>회원가입</h1>
            <p>서비스 이용을 위해 정보를 입력해 주세요.</p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit} noValidate>
            <div className={`input-group ${errors.email ? 'error' : ''}`}>
              <label className="floating-label">Email</label>
              <div className="email-input-wrapper">
                <input
                  name="email"
                  type="email"
                  className="input-field"
                  onChange={handleChange}
                  value={formData.email}
                  placeholder="example@dabo.com"
                />
                <button
                  type="button"
                  className={`duplicate-check-btn ${isEmailVerified ? 'verified' : ''}`}
                  onClick={handleDuplicateCheck}
                  disabled={isChecking}
                >
                  {isChecking ? "확인 중" : isEmailVerified ? <CheckCircle size={16} /> : "중복확인"}
                </button>
              </div>
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className={`input-group ${errors.password ? 'error' : ''}`}>
              <label className="floating-label">비밀번호</label>
              <div className="password-wrapper">
                <input name="password" type={showPassword ? "text" : "password"} className="input-field" onChange={handleChange} placeholder="8자 이상" />
                <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className={`input-group ${errors.confirmPassword ? 'error' : ''}`}>
              <label className="floating-label">비밀번호 확인</label>
              <div className="password-wrapper">
                <input name="confirmPassword" type={showConfirmPassword ? "text" : "password"} className="input-field" onChange={handleChange} placeholder="비밀번호 확인" />
                <button type="button" className="toggle-password" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>

            <div className="row-group">
              <div className={`input-group ${errors.name ? 'error' : ''}`}>
                <label className="floating-label">이름</label>
                <input name="name" type="text" className="input-field" onChange={handleChange} placeholder="이름" />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>
              <div className={`input-group ${errors.phone ? 'error' : ''}`}>
                <label className="floating-label">전화번호</label>
                <input name="phone" type="text" className="input-field" onChange={handleChange} placeholder="전화번호" />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            </div>

            <div className={`agreement-section ${errors.agreements ? 'error' : ''}`}>
              <div className="agreement-item">
                <input type="checkbox" checked={agreements.terms} onChange={() => handleCheck('terms')} />
                <label>(필수) 서비스 이용약관 동의 *</label>
              </div>
              <div className="agreement-item">
                <input type="checkbox" checked={agreements.privacy} onChange={() => handleCheck('privacy')} />
                <label>(필수) 개인정보 처리방침 동의 *</label>
              </div>
              <div className="agreement-item all">
                <input type="checkbox" checked={agreements.all} onChange={() => handleCheck('all')} />
                <label>전체 약관동의</label>
              </div>
              {errors.agreements && <span className="error-text">{errors.agreements}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={!isEmailVerified}>회원가입</button>
            <div className="form-footer">
              이미 계정이 있으신가요? <Link to="/login">로그인</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;