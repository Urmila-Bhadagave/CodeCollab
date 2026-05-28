package com.codecollab.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@Controller
public class EditorController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/editor/{projectId}/{fileId}")
    public void codeChange(
            @DestinationVariable Long projectId,
            @DestinationVariable Long fileId,
            @Payload Map<String, Object> payload,
            Principal principal) {

        String userEmail = principal != null ? principal.getName() : "anonymous";

        Map<String, Object> event = new HashMap<>();
        event.put("fileId", fileId);
        event.put("code", payload.get("code"));
        event.put("from", userEmail);
        event.put("cursorLine", payload.getOrDefault("cursorLine", 0));
        event.put("cursorCol", payload.getOrDefault("cursorCol", 0));

        messagingTemplate.convertAndSend(
            "/topic/editor/" + projectId + "/" + fileId, (Object) event
        );
    }

    @MessageMapping("/presence/{projectId}/join")
    public void userJoined(
            @DestinationVariable Long projectId,
            Principal principal) {
        if (principal == null) return;

        Map<String, String> payload = new HashMap<>();
        payload.put("email", principal.getName());
        payload.put("status", "online");

        messagingTemplate.convertAndSend(
            "/topic/presence/" + projectId, (Object) payload
        );
    }

    @MessageMapping("/presence/{projectId}/leave")
    public void userLeft(
            @DestinationVariable Long projectId,
            Principal principal) {
        if (principal == null) return;

        Map<String, String> payload = new HashMap<>();
        payload.put("email", principal.getName());
        payload.put("status", "offline");

        messagingTemplate.convertAndSend(
            "/topic/presence/" + projectId, (Object) payload
        );
    }

    @MessageMapping("/cursor/{projectId}")
    public void cursorMove(
            @DestinationVariable Long projectId,
            @Payload Map<String, Object> payload,
            Principal principal) {
        if (principal == null) return;

        Map<String, Object> cursorEvent = new HashMap<>();
        cursorEvent.put("email", principal.getName());
        cursorEvent.put("fileId", payload.getOrDefault("fileId", ""));
        cursorEvent.put("line", payload.getOrDefault("line", 0));
        cursorEvent.put("col", payload.getOrDefault("col", 0));

        messagingTemplate.convertAndSend(
            "/topic/cursors/" + projectId, (Object) cursorEvent
        );
    }
}