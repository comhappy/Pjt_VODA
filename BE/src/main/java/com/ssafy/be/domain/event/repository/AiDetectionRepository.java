package com.ssafy.be.domain.event.repository;

import com.ssafy.be.domain.event.entity.AiDetectionItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AiDetectionRepository extends JpaRepository<AiDetectionItem, Long> {
}
