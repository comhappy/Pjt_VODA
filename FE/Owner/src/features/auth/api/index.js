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
