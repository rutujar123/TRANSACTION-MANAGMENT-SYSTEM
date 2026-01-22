package com.org.TRANSACTION_MANAGMENT_SYSTEM.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;

public interface TransactionTicketRepository
        extends JpaRepository<TransactionTicket, String> {

    List<TransactionTicket> findByMerchantId(String merchantId);
}
