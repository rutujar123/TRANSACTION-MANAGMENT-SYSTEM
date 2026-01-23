package com.org.TRANSACTION_MANAGMENT_SYSTEM.Controller;

import org.springframework.web.bind.annotation.*;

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

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        return authService.registerMerchant(user);
    }

    @PostMapping("/login")
    public String login(@RequestParam String email,
                        @RequestParam String password) {
        return authService.login(email, password);
    }
}
