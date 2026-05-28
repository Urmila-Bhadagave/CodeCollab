// FILE: src/main/java/com/codecollab/backend/controller/ExecutionController.java
package com.codecollab.backend.controller;

import com.codecollab.backend.service.CodeExecutionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/execute")
@CrossOrigin(origins = "*")
public class ExecutionController {

    @Autowired
    private CodeExecutionService executionService;

    // Run code in a sandboxed Docker container
    @PostMapping
    public Map<String, String> execute(@RequestBody Map<String, String> body) {
        String language = body.get("language");
        String code = body.get("code");
        return executionService.runCode(language, code);
    }
}


