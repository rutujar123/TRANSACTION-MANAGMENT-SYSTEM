package com.org.TRANSACTION_MANAGMENT_SYSTEM.Controller;

import java.io.ByteArrayInputStream;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.BankStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.ExcelExportService;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.services.SupportDashboardService;

@CrossOrigin("*")
@RestController
@RequestMapping("/support")
public class SupportController {

	
	  @Autowired
	    private SupportDashboardService supportService;

	    @Autowired
	    private ExcelExportService excelService;

	    // 1️⃣ Load Support Dashboard
	    @GetMapping("/tickets")
	    public ResponseEntity<List<TransactionTicket>> getAllTickets() {
	        return ResponseEntity.ok(supportService.getAllTickets());
	    }

	    // 2️⃣ View Screenshot
	    @GetMapping(
	    	    value = "/screenshot/{filename}",
	    	    produces = "image/png"
	    	)
	    	public ResponseEntity<Resource> viewScreenshot(@PathVariable String filename) throws Exception {

	    	    Path path = Paths.get("uploads/screenshots/" + filename);
	    	    Resource resource = new UrlResource(path.toUri());

	    	    return ResponseEntity.ok()
	    	            .contentType(org.springframework.http.MediaType.IMAGE_PNG)
	    	            .body(resource);
	    	}
	     @PutMapping("/tickets/{orderId}/bank-status")
	    public ResponseEntity<String> updateBankStatus(
	            @PathVariable String orderId,
	            @RequestParam BankStatus bankStatus) {

	        supportService.updateBankStatus(orderId, bankStatus);
	        return ResponseEntity.ok("UPDATED");
	    }

	    // 4️⃣ Download Excel
	    @GetMapping("/tickets/download")
	    public ResponseEntity<InputStreamResource> downloadExcel() throws Exception {

	        ByteArrayInputStream excel =
	                excelService.exportTicketsToExcel(supportService.getAllTickets());

	        return ResponseEntity.ok()
	                .header("Content-Disposition", "attachment; filename=support_tickets.xlsx")
	                .body(new InputStreamResource(excel));
	    }
	
}
