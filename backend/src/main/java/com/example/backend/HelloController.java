package com.example.backend;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class HelloController {
    @GetMapping("/")
    public String Home() {
        return "This is the home page";
    }

    @GetMapping("/api/hello")
    public String sayHello() {
        return "This is a test for chrono";
    }
}
