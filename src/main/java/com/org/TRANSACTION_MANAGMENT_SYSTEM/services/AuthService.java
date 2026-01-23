package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.User;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // REGISTER (MERCHANT)
    public String registerMerchant(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            return "Email already registered";
        }
        userRepository.save(user);
        return "Merchant registered successfully";
    }

    // LOGIN (MERCHANT + SUPPORT)
    public Map<String, Object> login(String email, String password) {

        Map<String, Object> response = new HashMap<>();

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            response.put("error", "Invalid email");
            return response;
        }

        String hashed = PasswordUtil.hashPassword(password);

        if (!user.getPassword().equals(hashed)) {
            response.put("error", "Invalid password");
            return response;
        }

        response.put("message", "Login successful");
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        response.put("merchantId", user.getMerchantId());

        return response;
    }
}
