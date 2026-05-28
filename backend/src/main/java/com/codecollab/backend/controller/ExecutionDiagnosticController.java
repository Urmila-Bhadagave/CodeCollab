// FILE: src/main/java/com/codecollab/backend/controller/ExecutionDiagnosticController.java
// ADD this new file — do not remove ExecutionController.java
//
// Hit GET http://localhost:8081/api/execute/diagnose in your browser
// It will tell you exactly why Java execution is failing.

package com.codecollab.backend.controller;

import org.springframework.web.bind.annotation.*;

import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.TimeUnit;

@RestController
@RequestMapping("/api/execute")
@CrossOrigin(origins = "*")
public class ExecutionDiagnosticController {

    @GetMapping("/diagnose")
    public Map<String, Object> diagnose() {
        Map<String, Object> report = new LinkedHashMap<>();

        // 1. OS info
        report.put("os",      System.getProperty("os.name"));
        report.put("javaHome", System.getProperty("java.home"));
        report.put("tmpDir",  System.getProperty("java.io.tmpdir"));
        report.put("user",    System.getProperty("user.name"));

        // 2. PATH
        report.put("PATH", System.getenv("PATH"));

        // 3. Can we find docker?
        String dockerFound = null;
        String[] candidates = {
            "docker",
            "/usr/bin/docker",
            "/usr/local/bin/docker",
            "C:\\Program Files\\Docker\\Docker\\resources\\bin\\docker.exe",
        };
        for (String c : candidates) {
            try {
                ProcessBuilder pb = new ProcessBuilder(c, "--version");
                pb.redirectErrorStream(true);
                Process p = pb.start();
                String out = new String(p.getInputStream().readAllBytes()).trim();
                boolean ok  = p.waitFor(5, TimeUnit.SECONDS) && p.exitValue() == 0;
                if (ok) { dockerFound = c + " → " + out; break; }
            } catch (Exception e) {
                // not found at this path, continue
            }
        }
        report.put("dockerBinaryFound", dockerFound != null ? dockerFound : "NOT FOUND — Docker is not on PATH");

        // 4. Is Docker daemon running?
        if (dockerFound != null) {
            String daemonBin = dockerFound.split(" →")[0];
            try {
                ProcessBuilder pb = new ProcessBuilder(daemonBin, "info");
                pb.redirectErrorStream(true);
                Process p = pb.start();
                String out = new String(p.getInputStream().readAllBytes()).trim();
                boolean running = p.waitFor(8, TimeUnit.SECONDS) && p.exitValue() == 0;
                report.put("dockerDaemonRunning", running);
                if (!running) report.put("dockerDaemonError", out.substring(0, Math.min(500, out.length())));
            } catch (Exception e) {
                report.put("dockerDaemonRunning", false);
                report.put("dockerDaemonError", e.getMessage());
            }
        } else {
            report.put("dockerDaemonRunning", "unknown — binary not found");
        }

        // 5. Can we write to tmp?
        try {
            Path test = Files.createTempFile("cc-test-", ".txt");
            Files.writeString(test, "ok");
            Files.delete(test);
            report.put("tmpWritable", true);
        } catch (Exception e) {
            report.put("tmpWritable", false);
            report.put("tmpError", e.getMessage());
        }

        // 6. Quick hello-world Docker run (node:18-alpine)
        if (Boolean.TRUE.equals(report.get("dockerDaemonRunning"))) {
            String daemonBin = dockerFound.split(" →")[0];
            try {
                Path tmpDir = Files.createTempDirectory("cc-diag-");
                Files.writeString(tmpDir.resolve("main.js"), "console.log('Docker OK');");

                String mountPath = tmpDir.toAbsolutePath().toString().replace("\\", "/");
                if (System.getProperty("os.name","").toLowerCase().contains("win")) {
                    mountPath = mountPath.replaceFirst("^([A-Za-z]):/", "/$1/").toLowerCase();
                }

                ProcessBuilder pb = new ProcessBuilder(
                    daemonBin, "run", "--rm",
                    "--network=none", "--memory=64m",
                    "-v", mountPath + ":/code",
                    "node:18-alpine", "node", "/code/main.js"
                );
                pb.redirectErrorStream(true);
                Process p = pb.start();
                String out = new String(p.getInputStream().readAllBytes()).trim();
                boolean ok  = p.waitFor(20, TimeUnit.SECONDS) && p.exitValue() == 0;

                report.put("testDockerRunResult", ok ? "SUCCESS: " + out : "FAILED: " + out);

                // cleanup
                Files.walk(tmpDir).sorted(Comparator.reverseOrder())
                     .forEach(f -> f.toFile().delete());
            } catch (Exception e) {
                report.put("testDockerRunResult", "EXCEPTION: " + e.getMessage());
            }
        }

        // 7. Summary
        boolean allGood = dockerFound != null
            && Boolean.TRUE.equals(report.get("dockerDaemonRunning"))
            && Boolean.TRUE.equals(report.get("tmpWritable"));
        report.put("SUMMARY", allGood
            ? "✅ Everything looks good — code execution should work."
            : "❌ Problem detected — see fields above for details.");

        return report;
    }
}