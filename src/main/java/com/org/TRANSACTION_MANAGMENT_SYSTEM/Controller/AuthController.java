package com.org.TRANSACTION_MANAGMENT_SYSTEM.Controller;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.dto.LoginRequest;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.dto.RegisterRequest;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
