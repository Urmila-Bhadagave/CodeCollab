// FILE: src/main/java/com/codecollab/backend/controller/ChatController.java
// Full replacement — fixes comment WebSocket + REST

package com.codecollab.backend.controller;

import com.codecollab.backend.model.ChatMessage;
import com.codecollab.backend.model.CodeComment;
import com.codecollab.backend.repository.ChatMessageRepository;
import com.codecollab.backend.repository.CodeCommentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@org.springframework.stereotype.Controller
@RestController
@CrossOrigin(origins = "*")
public class ChatController {

    @Autowired private SimpMessagingTemplate messagingTemplate;
    @Autowired private ChatMessageRepository chatRepo;
    @Autowired private CodeCommentRepository commentRepo;

    // ── STOMP: chat message ───────────────────────────────────────────────────
    @MessageMapping("/chat/{projectId}")
    public void sendChat(
            @DestinationVariable Long projectId,
            @Payload Map<String, String> payload,
            Principal principal) {

        String email = principal != null ? principal.getName() : "anonymous";

        ChatMessage msg = new ChatMessage();
        msg.setProjectId(projectId);
        msg.setSenderEmail(email);
        msg.setContent(payload.get("content"));
        chatRepo.save(msg);

        messagingTemplate.convertAndSend("/topic/chat/" + projectId, msg);
    }

    // ── REST: chat history ────────────────────────────────────────────────────
    @GetMapping("/api/chat/{projectId}/history")
    public List<ChatMessage> getHistory(@PathVariable Long projectId) {
        return chatRepo.findTop50ByProjectIdOrderBySentAtAsc(projectId);
    }

    // ── STOMP: add inline comment ─────────────────────────────────────────────
    @MessageMapping("/comment/{projectId}")
    public void addComment(
            @DestinationVariable Long projectId,
            @Payload Map<String, Object> payload,
            Principal principal) {

        String email = principal != null ? principal.getName() : "anonymous";

        // FIX: payload values can be Integer, Long, or String depending on
        // how the JSON was parsed — handle all cases safely
        Long fileId = toLong(payload.get("fileId"));
        int  lineNumber = toInt(payload.get("lineNumber"));
        String text = String.valueOf(payload.getOrDefault("text", ""));

        if (fileId == null || fileId <= 0) {
            System.err.println("[Comment] Invalid fileId in payload: " + payload);
            return;
        }
        if (text.isBlank()) {
            System.err.println("[Comment] Empty text in payload: " + payload);
            return;
        }

        CodeComment comment = new CodeComment();
        comment.setProjectId(projectId);
        comment.setFileId(fileId);
        comment.setLineNumber(lineNumber);
        comment.setText(text);
        comment.setAuthorEmail(email);
        commentRepo.save(comment);

        System.out.println("[Comment] Saved id=" + comment.getId()
            + " file=" + fileId + " line=" + lineNumber + " by=" + email);

        // Broadcast to all project subscribers
        messagingTemplate.convertAndSend("/topic/comments/" + projectId, comment);
    }

    // ── REST: get comments for a file ─────────────────────────────────────────
    @GetMapping("/api/comments/file/{fileId}")
    public List<CodeComment> getComments(@PathVariable Long fileId) {
        return commentRepo.findByFileIdOrderByLineNumberAsc(fileId);
    }

    // ── Helpers ───────────────────────────────────────────────────────────────
    private Long toLong(Object val) {
        if (val == null) return null;
        try {
            if (val instanceof Number) return ((Number) val).longValue();
            return Long.parseLong(val.toString().trim());
        } catch (Exception e) { return null; }
    }

    private int toInt(Object val) {
        if (val == null) return 0;
        try {
            if (val instanceof Number) return ((Number) val).intValue();
            return Integer.parseInt(val.toString().trim());
        } catch (Exception e) { return 0; }
    }
}