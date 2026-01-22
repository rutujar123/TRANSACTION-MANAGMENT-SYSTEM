package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.User;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.Role;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String registerMerchant(User userRequest) {

        if (userRepository.existsByEmail(userRequest.getEmail())) {
            return "Email already registered";
        }

        User user = new User();
        user.setMerchantId("MER-" + UUID.randomUUID());
        user.setMerchantName(userRequest.getMerchantName());
        user.setEmail(userRequest.getEmail());
        user.setMobileNumber(userRequest.getMobileNumber());
        user.setPassword(
                PasswordUtil.hashPassword(userRequest.getPassword())
        );
        user.setRole(Role.MERCHANT);
        user.setCreatedAt(LocalDateTime.now());

        userRepository.save(user);
        return "Merchant registered successfully";
    }

    public String login(String email, String password) {

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return "Invalid email";
        }

        String hashedPassword = PasswordUtil.hashPassword(password);

        if (!user.getPassword().equals(hashedPassword)) {
            return "Invalid password";
        }

        return "Login successful : " + user.getRole();
    }
}
