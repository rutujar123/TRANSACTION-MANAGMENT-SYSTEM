
package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.dto.LoginRequest;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.dto.RegisterRequest;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.User;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ MERCHANT REGISTRATION ONLY
    public String register(RegisterRequest request) {

        if (request.getMerchantId() == null || request.getMerchantId().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "merchantId required");
        }

        if (userRepository.existsById(request.getMerchantId())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Merchant already exists");
        }

        User user = new User();
        user.setMerchantId(request.getMerchantId());        // visible
        user.setEmail(request.getEmail());
        user.setMobileNumber(request.getMobileNumber());
        user.setPassword(PasswordUtil.hashPassword(
                request.getPassword()));  
        user.setMerchantName(request.getMerchantName());
        user.setRole("MERCHANT");                           // fixed

        userRepository.save(user);
        return "Merchant registered successfully";
    }

    // ✅ LOGIN FOR MERCHANT + SUPPORT
    public String login(LoginRequest request) {

        User user = userRepository.findByMerchantId(request.getMerchantId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Invalid credentials"));

        if (!PasswordUtil.matches(request.getPassword(), user.getPassword())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Invalid credentials");
        }

        return "Login successful as " + user.getRole();
    }
}

