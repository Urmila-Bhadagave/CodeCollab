

package com.codecollab.backend.service;

import org.springframework.stereotype.Service;

import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.regex.*;

@Service
public class CodeExecutionService {

    private static final Map<String, String> DOCKER_IMAGE = new HashMap<>() {{
        put("javascript", "node:18-alpine");
        put("python",     "python:3.11-alpine");
        put("java",       "eclipse-temurin:17-alpine");
        put("cpp",        "gcc:13");
        put("c",          "gcc:13");
        put("php",        "php:8-alpine");
    }};

    private static final Map<String, String> DEFAULT_FILENAME = new HashMap<>() {{
        put("javascript", "main.js");
        put("python",     "main.py");
        put("java",       "Main.java");
        put("cpp",        "main.cpp");
        put("c",          "main.c");
        put("php",        "main.php");
    }};

    public Map<String, String> runCode(String language, String code) {

        if ("css".equals(language) || "html".equals(language)) {
            return result("", language.toUpperCase() + " is not executable.");
        }
        if (!DOCKER_IMAGE.containsKey(language)) {
            return result("", "Unsupported language: " + language);
        }

        // Use C:\codecollab-tmp — no spaces (AppData\Local\Temp has spaces, breaks Docker -v)
        Path tempDir;
        try {
            Path base = Paths.get("C:\\codecollab-tmp");
            Files.createDirectories(base);
            tempDir = base.resolve("cc-" + UUID.randomUUID().toString().replace("-", ""));
            Files.createDirectories(tempDir);
        } catch (IOException e) {
            return result("", "Failed to create temp dir: " + e.getMessage());
        }

        try {
            String fileName   = DEFAULT_FILENAME.get(language);
            String javaClass  = "Main";
            String sourceCode = code;

            if ("java".equals(language)) {
                // ── Detect class name ─────────────────────────────────────────
                // Match BOTH "public class Foo" AND "class Foo" (non-public)
                // Also matches "public class", "class", etc.
                Matcher classMatcher = Pattern
                    .compile("(?:public\\s+)?class\\s+(\\w+)")
                    .matcher(code);

                boolean hasClass   = classMatcher.find();
                boolean hasMain    = code.contains("public static void main")
                                  || code.contains("static public void main");

                if (hasClass) {
                    // Use the class name found in code as filename
                    javaClass  = classMatcher.group(1);
                    fileName   = javaClass + ".java";
                    sourceCode = code; // use as-is — don't wrap

                    System.out.println("[Exec] Java class detected: " + javaClass
                        + " hasMain=" + hasMain);

                    // If the class exists but has NO main, add one
                    // (e.g. utility class being tested)
                    if (!hasMain) {
                        // Insert main before last closing brace
                        int lastBrace = sourceCode.lastIndexOf('}');
                        if (lastBrace >= 0) {
                            sourceCode = sourceCode.substring(0, lastBrace)
                                + "\n    public static void main(String[] args) throws Exception {\n"
                                + "        System.out.println(new " + javaClass + "());\n"
                                + "    }\n"
                                + "}";
                        }
                    }
                } else {
                    // No class at all — pure snippet, wrap it
                    javaClass  = "Main";
                    fileName   = "Main.java";
                    sourceCode =
                        "public class Main {\n" +
                        "    public static void main(String[] args) throws Exception {\n" +
                        sourceCode + "\n" +
                        "        System.out.flush();\n" +
                        "    }\n" +
                        "}";
                }
            }

            Files.writeString(tempDir.resolve(fileName), sourceCode, StandardOpenOption.CREATE);

            // ── Windows path → Docker mount path ──────────────────────────────
            // "C:\codecollab-tmp\cc-abc" → "/c/codecollab-tmp/cc-abc"
            String winPath   = tempDir.toAbsolutePath().toString();
            String mountPath = winPath.replace("\\", "/");
            if (mountPath.length() >= 2 && mountPath.charAt(1) == ':') {
                mountPath = "/" + Character.toLowerCase(mountPath.charAt(0)) + mountPath.substring(2);
            }

            // ── Docker command ────────────────────────────────────────────────
            String runCmd = buildRunCmd(language, fileName, javaClass);

            List<String> cmd = new ArrayList<>(Arrays.asList(
                "docker", "run", "--rm",
                "--memory=256m",
                "--cpus=0.5",
                "-a", "stdin",
                "-a", "stdout",
                "-a", "stderr",
                "-v", mountPath + ":/code",
                DOCKER_IMAGE.get(language),
                "sh", "-c", runCmd
            ));

            System.out.println("[Exec] CMD: " + String.join(" ", cmd));
            System.out.println("[Exec] Source:\n" + sourceCode);

            ProcessBuilder pb = new ProcessBuilder(cmd);
            pb.redirectErrorStream(true); // merge stderr → stdout, single read loop

            Process process = pb.start();

            // Read all output synchronously — no async threads needed
            StringBuilder output = new StringBuilder();
            try (BufferedReader br = new BufferedReader(
                    new InputStreamReader(process.getInputStream()))) {
                String line;
                while ((line = br.readLine()) != null) {
                    output.append(line).append("\n");
                }
            }

            boolean done = process.waitFor(30, TimeUnit.SECONDS);
            if (!done) {
                process.destroyForcibly();
                return result("", "Timed out after 30 seconds.");
            }

            int    exit = process.exitValue();
            String out  = output.toString().trim();

            System.out.println("[Exec] exit=" + exit + " out=[" + out + "]");

            if (exit == 0) {
                return result(out.isEmpty() ? "(no output)" : out, "");
            } else {
                return result("", out.isEmpty() ? "Process exited with code " + exit : out);
            }

        } catch (IOException e) {
            return result("", "Docker error: " + e.getMessage());
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return result("", "Execution interrupted.");
        } finally {
            deleteTempDir(tempDir);
        }
    }

    private String buildRunCmd(String language, String fileName, String javaClass) {
        return switch (language) {
            case "javascript" -> "node /code/main.js";
            // -u = unbuffered stdout — Python output never gets stuck in buffer
            case "python"     -> "python3 -u /code/main.py";
            // javac 2>&1 → compile errors visible; java flushes stdout on exit
            case "java"       -> "cd /code && javac -encoding UTF-8 " + fileName
                                 + " 2>&1 && java -Dfile.encoding=UTF-8 " + javaClass;
            case "cpp"        -> "cd /code && g++ main.cpp -o main 2>&1 && ./main";
            case "c"          -> "cd /code && gcc main.c -o main 2>&1 && ./main";
            case "php"        -> "php /code/main.php";
            default           -> "echo unsupported";
        };
    }

    private Map<String, String> result(String output, String error) {
        Map<String, String> m = new HashMap<>();
        m.put("output", output.trim());
        m.put("error",  error.trim());
        return m;
    }

    private void deleteTempDir(Path dir) {
        try {
            Files.walk(dir)
                 .sorted(Comparator.reverseOrder())
                 .forEach(p -> { try { Files.delete(p); } catch (Exception ignored) {} });
        } catch (Exception ignored) {}
    }
}