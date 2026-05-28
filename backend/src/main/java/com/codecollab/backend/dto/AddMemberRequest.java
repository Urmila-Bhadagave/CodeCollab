package com.codecollab.backend.dto;

import lombok.Data;

@Data
public class AddMemberRequest {
    private Long projectId;
    private String email;
    private String role;
}