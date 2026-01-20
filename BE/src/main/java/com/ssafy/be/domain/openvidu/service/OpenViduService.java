package com.ssafy.be.domain.openvidu.service;

import io.openvidu.java.client.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class OpenViduService {

    private final OpenVidu openVidu;

    public String initializeSessionAndGetToken(String sessionId) throws OpenViduJavaClientException, OpenViduHttpException {
        Session session = findOrCreateSession(sessionId);
        ConnectionProperties connectionProperties = new ConnectionProperties.Builder()
                .type(ConnectionType.WEBRTC)
                .role(OpenViduRole.PUBLISHER)
                .build();
        Connection connection = session.createConnection(connectionProperties);
        return connection.getToken();
    }

    private Session findOrCreateSession(String sessionId) throws OpenViduJavaClientException, OpenViduHttpException {
        // Fetch active sessions from OpenVidu server
        openVidu.fetch();
        Optional<Session> existingSession = openVidu.getActiveSessions().stream()
                .filter(s -> s.getSessionId().equals(sessionId))
                .findFirst();

        if (existingSession.isPresent()) {
            return existingSession.get();
        } else {
            SessionProperties sessionProperties = new SessionProperties.Builder()
                    .customSessionId(sessionId)
                    .build();
            return openVidu.createSession(sessionProperties);
        }
    }
}
