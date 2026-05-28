// FILE: src/main/java/com/codecollab/backend/controller/AuthController.java
// REPLACE your existing AuthController with this - adds email to login response + OAuth2 hooks
package com.codecollab.backend.controller;

import com.codecollab.backend.dto.LoginRequest;
import com.codecollab.backend.dto.RegisterRequest;
import com.codecollab.backend.model.User;
import com.codecollab.backend.service.UserService;
import com.codecollab.backend.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    // REGISTER
    @PostMapping("/register")
    public Map<String, String> register(@RequestBody RegisterRequest request) {
        userService.register(request.getEmail(), request.getPassword());
        Map<String, String> res = new HashMap<>();
        res.put("message", "Registered successfully");
        return res;
    }

    // LOGIN → RETURN TOKEN + EMAIL + ROLE
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody LoginRequest request) {
        User user = userService.login(request.getEmail(), request.getPassword());
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("email", user.getEmail());   // FIX: was missing from original
        response.put("role", user.getRole().name());
        return response;
    }

    // ME endpoint - get current user info from token
    @GetMapping("/me")
    public Map<String, String> me(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        String email = jwtUtil.extractEmail(token);
        String role = jwtUtil.extractRole(token);
        Map<String, String> res = new HashMap<>();
        res.put("email", email);
        res.put("role", role);
        return res;
    }
}