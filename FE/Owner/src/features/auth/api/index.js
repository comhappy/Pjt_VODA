import api from '../../../shared/api/client';

/**
 * 로그인 API
 * @param {Object} credentials - 로그인 정보
 * @param {string} credentials.email - 이메일
 * @param {string} credentials.password - 비밀번호
 * @returns {Promise<Object>} 로그인 응답 (accessToken, refreshToken, email, name)
 * @throws {Error} API 에러
 *
 * Error Codes:
 * - 400: 잘못된 요청입니다
 * - 401: 아이디 또는 비밀번호를 확인해주세요
 * - 404: 회원이 존재하지 않습니다. 회원가입을 해주세요
 * - 429: 요청이 너무 많습니다. 잠시 후 다시 시도해주세요
 * - 500: 서버 오류입니다
 * - 503: 서비스 불가 (서버 과부하, 유지보수 중)
 */
export const login = async ({ email, password }) => {
  try {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      const { code, message } = error.response.data;
      const errorData = {
        code,
        message,
      };
      throw errorData;
    }
    throw error;
  }
};

/**
 * 회원가입 API
 * @param {Object} signupData - 회원가입 정보
 * @param {string} signupData.email - 이메일
 * @param {string} signupData.password - 비밀번호
 * @param {string} signupData.name - 이름
 * @param {string} signupData.phoneNumber - 전화번호
 * @param {boolean} signupData.serviceAgree - 서비스 이용약관 동의
 * @param {boolean} signupData.personalInfoAgree - 개인정보 처리방침 동의
 * @returns {Promise<Object>} 회원가입 응답 (accessToken, refreshToken, email, name)
 * @throws {Error} API 에러
 *
 * Error Codes:
 * - 400: 잘못된 요청입니다
 * - 409: 이미 사용 중인 이메일입니다
 * - 429: 요청이 너무 많습니다. 잠시 후 다시 시도해주세요
 * - 500: 서버 오류입니다
 * - 503: 서비스 불가 (서버 과부하, 유지보수 중)
 */
export const signup = async ({ email, password, name, phoneNumber, serviceAgree, personalInfoAgree }) => {
  try {
    const response = await api.post('/auth/signup', {
      email,
      password,
      name,
      phoneNumber,
      serviceAgree,
      personalInfoAgree,
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      const { code, message } = error.response.data;
      const errorData = {
        code,
        message,
      };
      throw errorData;
    }
    throw error;
  }
};

/**
 * 이메일 중복 확인 API
 * @param {string} email - 확인할 이메일
 * @returns {Promise<Object>} 응답
 * @throws {Error} API 에러 (409: 이미 사용 중인 이메일)
 */
export const checkEmail = async (email) => {
  try {
    const response = await api.get('/auth/check-email', {
      params: { email },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      const { code, message } = error.response.data;
      const errorData = {
        code,
        message,
      };
      throw errorData;
    }
    throw error;
  }
};
