package com.ssafy.be.global.config;

import com.ssafy.be.global.jwt.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

  private final JwtAuthenticationFilter jwtAuthenticationFilter;

  @Bean
  public BCryptPasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
  }

  @Bean
  public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    http
        // 1. CSRF 해제 (REST API이므로)
        .csrf(AbstractHttpConfigurer::disable)
        // 2. CORS 설정 연결 (아래 정의한 source 사용)
        .cors(cors -> cors.configurationSource(corsConfigurationSource()))
        // 3. 모든 요청에 대해 인증 없이 허용 (401 에러 해결)
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/auth/**","/ws/**", "/ws-stomp/**").permitAll()
            .anyRequest().permitAll()
            // TODO: 나중에 .anyRequest().authenticated() 로 바꾸기!!
        )
        // 4. JWT 필터를 UsernamePasswordAuthenticationFilter 앞에 배치
        .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

    return http.build();
  }

  @Bean
  public CorsConfigurationSource corsConfigurationSource() {
    CorsConfiguration configuration = new CorsConfiguration();

    // 프론트엔드 도메인 허용
    // TODO: vercel 배포시 추가로 해당 주소도 CORS 허용
    configuration.setAllowedOrigins(Arrays.asList("http://localhost:3000", "http://localhost:3001", "http://43.203.240.171:3000"));
    configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
    configuration.setAllowedHeaders(Arrays.asList("*"));
    configuration.setAllowCredentials(true);
    configuration.setMaxAge(3600L);

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", configuration);
    return source;
  }
}