package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.BankStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.QueryStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.repository.TransactionTicketRepository;

@Service
public class SupportDashboardService {
     @Autowired
     private TransactionTicketRepository repo;
     
     public List<TransactionTicket> getAllTickets()
     {
    	 return repo.findAll();
     }
     public TransactionTicket getByOrderId(String orderId)
    {
	      return repo.findById(orderId).orElseThrow(()->new RuntimeException("ticket not found"));
    }
     public void updateBankStatus(String orderId, BankStatus status) {

         TransactionTicket ticket = getByOrderId(orderId);
         ticket.setBankStatus(status);
         ticket.setQueryStatus(QueryStatus.RESOLVED);

         repo.save(ticket);
     }
}