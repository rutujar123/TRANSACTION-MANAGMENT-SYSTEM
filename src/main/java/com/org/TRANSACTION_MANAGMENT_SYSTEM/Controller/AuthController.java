package com.org.TRANSACTION_MANAGMENT_SYSTEM.Controller;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.dto.LoginRequest;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.User;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.AuthService;
@CrossOrigin("*")
@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // REGISTER (MERCHANT)
    @PostMapping("/register")
    public String register(@RequestBody User user) {
        return authService.registerMerchant(user);
    }

    // LOGIN (MERCHANT + SUPPORT)
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest request) {
        return authService.login(
                request.getEmail(),
                request.getPassword()
        );
    }
}
