package com.org.TRANSACTION_MANAGMENT_SYSTEM.Controller;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.MovinoStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.ExcelExportService;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.TransactionTicketService;

@RestController
@RequestMapping("/merchant")
public class TransactionTicketController {

    @Autowired
    private TransactionTicketService service;

    @Autowired
    private ExcelExportService excelService;

    @PostMapping(value = "/transaction", consumes = "multipart/form-data")
    public ResponseEntity<?> submitTransaction(
            @RequestParam String merchantId,
            @RequestParam String movinoOrderId,
            @RequestParam String transactionDatetime,
            @RequestParam BigDecimal transactionAmount,
            @RequestParam MovinoStatus movinoStatus,
            @RequestParam MultipartFile screenshot
    ) throws IOException {

        return ResponseEntity.ok(
                service.createTicket(
                        merchantId,
                        movinoOrderId,
                        transactionDatetime,
                        transactionAmount,
                        movinoStatus,
                        screenshot
                )
        );
    }

    @GetMapping("/tickets")
    public ResponseEntity<List<TransactionTicket>> getAllTickets() {
        return ResponseEntity.ok(service.getAllTickets());
    }

    @GetMapping("/tickets/download")
    public ResponseEntity<InputStreamResource> downloadTicketsExcel() throws Exception {

        List<TransactionTicket> tickets = service.getAllTickets();
        ByteArrayInputStream excel = excelService.exportTicketsToExcel(tickets);

        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=tickets.xlsx")
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(new InputStreamResource(excel));
    }
}
