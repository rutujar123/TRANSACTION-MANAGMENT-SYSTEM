package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.BankStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.MovinoStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.QueryStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.repository.TransactionTicketRepository;

import jakarta.transaction.Transactional;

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
     @Transactional
     public TransactionTicket updateBankStatus(
             String movinoOrderId,
             BankStatus bankStatus
     ) {

         TransactionTicket ticket = repo.findById(movinoOrderId)
                 .orElseThrow(() -> new RuntimeException("Ticket not found"));

         // ✅ Bank Status
         ticket.setBankStatus(bankStatus);

         // ✅ Query Status
         ticket.setQueryStatus(QueryStatus.RESOLVED);

         // ✅ Movino Status (IMPORTANT FIX)
         if (bankStatus == BankStatus.SUCCESS) {
             ticket.setMovinoStatus(MovinoStatus.SUCCESS);
         } else if (bankStatus == BankStatus.FAILED) {
             ticket.setMovinoStatus(MovinoStatus.FAILED);
         } else {
             ticket.setMovinoStatus(MovinoStatus.PENDING);
         }

         return repo.save(ticket);
     }


}