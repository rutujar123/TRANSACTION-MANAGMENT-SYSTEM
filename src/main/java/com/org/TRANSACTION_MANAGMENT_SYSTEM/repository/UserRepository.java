package com.org.TRANSACTION_MANAGMENT_SYSTEM.repository;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, String> {

    Optional<User> findByMerchantId(String merchantId);

}
