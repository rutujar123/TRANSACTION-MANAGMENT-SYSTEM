package com.org.TRANSACTION_MANAGMENT_SYSTEM.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.User;

public interface UserRepository extends JpaRepository<User, String> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}
