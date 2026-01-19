# 1. 베이스 이미지 설정 (가벼운 버전 사용)
FROM eclipse-temurin:17-jre-jammy

# 2. 작업 디렉토리 생성
WORKDIR /app

# 3. 젠킨스에서 빌드 완료된 JAR 파일을 도커 안으로 복사
# (./gradlew build 결과물이 BE/build/libs/ 아래에 생성됨을 이용)
COPY build/libs/*.jar app.jar

# 4. 실행 명령어
ENTRYPOINT ["java", "-jar", "app.jar"]