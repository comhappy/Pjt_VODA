package com.ssafy.be.domain.video.repository;

import com.ssafy.be.domain.video.entity.Video;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface VideoRepository extends JpaRepository<Video, Long> {

    // 중복 저장 방지 - AI가 리포트를 보냈을 때, 이 영상이 이미 DB에 있는지 확인합니다.
    Optional<Video> findByVideoUrl(String videoUrl);

    // 점주용 영상 목록 조회
    // Video -> Camera -> Store 타고 들어가서 storeId로 검색 + 날짜 범위
    List<Video> findByCamera_Store_StoreIdAndStartDateTimeBetween(
            Long storeId,
            LocalDateTime start,
            LocalDateTime end
    );
}
