//package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;
//
//import java.io.IOException;
//import java.math.BigDecimal;
//import java.nio.file.Files;
//import java.nio.file.Paths;
//import java.nio.file.StandardCopyOption;
//import java.time.LocalDateTime;
//import java.util.List;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//import org.springframework.web.multipart.MultipartFile;
//
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.BankStatus;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.MovinoStatus;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.QueryStatus;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.repository.TransactionTicketRepository;
//
//@Service
//public class TransactionTicketService {
//
//    @Autowired
//    private TransactionTicketRepository repo;
//
//    private final String UPLOAD_DIR = "uploads/screenshots/";
//
//    public TransactionTicket createTicket(
//            String merchantId,
//            String movinoOrderId,
//            String transactionDatetime,
//            BigDecimal amount,
//            MovinoStatus movinoStatus,
//            MultipartFile screenshot
//    ) throws IOException {
//
//        // Create folder if not exists
//        Files.createDirectories(Paths.get(UPLOAD_DIR));
//
//        String fileName = movinoOrderId + "_" + screenshot.getOriginalFilename();
//        String filePath = UPLOAD_DIR + fileName;
//
//        Files.copy(
//                screenshot.getInputStream(),
//                Paths.get(filePath),
//                StandardCopyOption.REPLACE_EXISTING
//        );
//
//        TransactionTicket ticket = new TransactionTicket();
//        ticket.setMerchantId(merchantId);
//        ticket.setMovinoOrderId(movinoOrderId);
//        ticket.setTransactionDatetime(
//                LocalDateTime.parse(transactionDatetime)
//        );
//        ticket.setTransactionAmount(amount);
//        ticket.setMovinoStatus(movinoStatus);
//
//        ticket.setScreenshotPath(filePath); // ✅ AUTO SET
//        ticket.setBankStatus(BankStatus.PENDING);
//        ticket.setQueryStatus(QueryStatus.PENDING);
//        ticket.setCreatedAt(LocalDateTime.now());
//
//        return repo.save(ticket);
//    }
//    public List<TransactionTicket> getTicketsByMerchant(String merchantId) {
//        return repo.findByMerchantId(merchantId);
//    }
//
//
//}


package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.BankStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.MovinoStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.QueryStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.repository.TransactionTicketRepository;

@Service
public class TransactionTicketService {

    @Autowired
    private TransactionTicketRepository repo;

    private final String UPLOAD_DIR = "uploads/screenshots/";

    // 🔁 UPDATED: single-ID based logic
    public TransactionTicket createTicket(
            String loginMerchantId,     // 🔴 MAIN merchant (from header)
            String actingMerchantId,    // 🔴 MAIN or SUB (dropdown)
            String movinoOrderId,
            String transactionDatetime,
            BigDecimal amount,
            MovinoStatus movinoStatus,
            MultipartFile screenshot
    ) throws IOException {

        // 🔴 VALIDATION: acting ID must belong to login merchant
        if (
            !actingMerchantId.equals(loginMerchantId) &&
            !actingMerchantId.startsWith(loginMerchantId + "-")
        ) {
            throw new RuntimeException("Invalid merchant selection");
        }

        Files.createDirectories(Paths.get(UPLOAD_DIR));

        String fileName = movinoOrderId + "_" + screenshot.getOriginalFilename();
        String filePath = UPLOAD_DIR + fileName;

        Files.copy(
                screenshot.getInputStream(),
                Paths.get(filePath),
                StandardCopyOption.REPLACE_EXISTING
        );

        TransactionTicket ticket = new TransactionTicket();

        ticket.setMerchantId(loginMerchantId);
        ticket.setRaisedByMerchantId(actingMerchantId);

        ticket.setMovinoOrderId(movinoOrderId);
        ticket.setTransactionDatetime(LocalDateTime.parse(transactionDatetime));
        ticket.setTransactionAmount(amount);
        ticket.setMovinoStatus(movinoStatus);
        ticket.setScreenshotPath(filePath);
        ticket.setBankStatus(BankStatus.PENDING);
        ticket.setQueryStatus(QueryStatus.PENDING);
        ticket.setCreatedAt(LocalDateTime.now());

        return repo.save(ticket);
    }
    // ✅ MERCHANT DASHBOARD (main + all sub tickets)
    public List<TransactionTicket> getDashboardTickets(String loginMerchantId) {
        return repo.findByMerchantId(loginMerchantId);
    }
    
 // ✅ DROPDOWN DATA (main + sub merchant ids)
    public List<String> getMerchantDropdown(String loginMerchantId) {

       
        List<String> ids =
                repo.findDropdownMerchantIds(loginMerchantId);

     
        if (!ids.contains(loginMerchantId)) {
            ids.add(0, loginMerchantId);
        }

        return ids;
    }

}

