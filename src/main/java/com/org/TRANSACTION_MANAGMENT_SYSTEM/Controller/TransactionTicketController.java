//package com.org.TRANSACTION_MANAGMENT_SYSTEM.Controller;
//
//import java.io.ByteArrayInputStream;
//import java.io.IOException;
//import java.math.BigDecimal;
//import java.util.List;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.core.io.InputStreamResource;
//import org.springframework.http.MediaType;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.CrossOrigin;
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.bind.annotation.RequestMapping;
//import org.springframework.web.bind.annotation.RequestParam;
//import org.springframework.web.bind.annotation.RestController;
//import org.springframework.web.multipart.MultipartFile;
//
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.MovinoStatus;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.ExcelExportService;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.TransactionTicketService;
//
//@CrossOrigin("*")
//@RestController
//@RequestMapping("/merchant")
//public class TransactionTicketController {
//
//    @Autowired
//    private TransactionTicketService service;
//
//    @Autowired
//    private ExcelExportService excelService;
//
//    @PostMapping(value = "/transaction", consumes = "multipart/form-data")
//    public ResponseEntity<?> submitTransaction(
//            @RequestParam String merchantId,
//            @RequestParam String movinoOrderId,
//            @RequestParam String transactionDatetime,
//            @RequestParam BigDecimal transactionAmount,
//            @RequestParam MovinoStatus movinoStatus,
//            @RequestParam MultipartFile screenshot
//    ) throws IOException {
//
//        return ResponseEntity.ok(
//                service.createTicket(
//                        merchantId,
//                        movinoOrderId,
//                        transactionDatetime,
//                        transactionAmount,
//                        movinoStatus,
//                        screenshot
//                )
//        );
//    }
//
//
//    // ✅ NEW – ONLY LOGGED / SPECIFIC MERCHANT TICKETS
//    @GetMapping("/tickets/by-merchant")
//    public ResponseEntity<List<TransactionTicket>> getTicketsByMerchant(
//            @RequestParam String merchantId) {
//
//        return ResponseEntity.ok(
//                service.getTicketsByMerchant(merchantId)
//        );
//    }
//
//    @GetMapping("/tickets/download")
//    public ResponseEntity<InputStreamResource> downloadTicketsExcel(
//            @RequestParam String merchantId) throws Exception {
//
//        List<TransactionTicket> tickets =
//                service.getTicketsByMerchant(merchantId);
//
//        ByteArrayInputStream excel =
//                excelService.exportTicketsToExcel(tickets);
//
//        return ResponseEntity.ok()
//                .header("Content-Disposition", "attachment; filename=tickets.xlsx")
//                .contentType(MediaType.APPLICATION_OCTET_STREAM)
//                .body(new InputStreamResource(excel));
//    }
//
//}

package com.org.TRANSACTION_MANAGMENT_SYSTEM.Controller;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.MovinoStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.TransactionTicketService;

@CrossOrigin("*")
@RestController
@RequestMapping("/merchant")
public class TransactionTicketController {

    @Autowired
    private TransactionTicketService service;

    @PostMapping(value = "/transaction", consumes = "multipart/form-data")
    public ResponseEntity<?> submitTransaction(

            // 🔴 ADDED: login merchant from header
            @RequestHeader("X-MERCHANT-ID") String loginMerchantId,

            // 🔴 ADDED: ONLY ONE ID from dropdown (main or sub)
            @RequestParam String actingMerchantId,

            @RequestParam String movinoOrderId,
            @RequestParam String transactionDatetime,
            @RequestParam BigDecimal transactionAmount,
            @RequestParam MovinoStatus movinoStatus,
            @RequestParam MultipartFile screenshot
    ) throws IOException {

        return ResponseEntity.ok(
                service.createTicket(
                     loginMerchantId,     // 🔴 MAIN (login)
                        actingMerchantId,    // 🔴 SINGLE selected ID
                        movinoOrderId,
                        transactionDatetime,
                        transactionAmount,
                        movinoStatus,
                        screenshot
                )
        );
    }
 // ✅ MERCHANT DASHBOARD (main + all sub tickets)
    @GetMapping("/tickets/dashboard")
    public ResponseEntity<List<TransactionTicket>> getDashboardTickets(
            @RequestHeader("X-MERCHANT-ID") String loginMerchantId
    ) {
        return ResponseEntity.ok(
                service.getDashboardTickets(loginMerchantId)
        );
    }
 // ✅ ADD NEW MERCHANT ID (from frontend Add button)
 // ✅ DROPDOWN API
    @GetMapping("/merchant-dropdown")
    public ResponseEntity<List<String>> getMerchantDropdown(
            @RequestHeader("X-MERCHANT-ID") String loginMerchantId
    ) {
        return ResponseEntity.ok(
                service.getMerchantDropdown(loginMerchantId)
        );
    }

}
