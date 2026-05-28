package com.codecollab.backend.service;

import com.codecollab.backend.model.User;
import com.codecollab.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.codecollab.backend.model.Role;
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // 🔐 REGISTER
    public User register(String email, String password) {

        User user = new User();
        user.setEmail(email);

        // encrypt password
        user.setPassword(passwordEncoder.encode(password));

        user.setRole(Role.EDITOR);

        return userRepository.save(user);
    }

    // 🔐 LOGIN
    public User login(String email, String password) {

        // check if user exists
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // check password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return user;
    }
}