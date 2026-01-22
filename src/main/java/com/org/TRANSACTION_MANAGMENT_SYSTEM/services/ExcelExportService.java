package com.org.TRANSACTION_MANAGMENT_SYSTEM.services;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class ExcelExportService {

    public ByteArrayInputStream exportTicketsToExcel(List<TransactionTicket> tickets) throws Exception {

        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Transaction Tickets");

        Row header = sheet.createRow(0);
        String[] columns = {
           "Merchant ID", "movinoOrderId",
            "Amount", "Movino Status",
            "Bank Status", "Query Status",
            "Date", "Screenshot Path"
        };

        for (int i = 0; i < columns.length; i++) {
            header.createCell(i).setCellValue(columns[i]);
        }

        int rowIdx = 1;
        for (TransactionTicket t : tickets) {
            Row row = sheet.createRow(rowIdx++);

            row.createCell(0).setCellValue(t.getMovinoOrderId());              // ✅ PK
            row.createCell(1).setCellValue(t.getMerchantId());
            row.createCell(2).setCellValue(t.getTransactionAmount().doubleValue());
            row.createCell(3).setCellValue(t.getMovinoStatus().name());
            row.createCell(4).setCellValue(t.getBankStatus().name());
            row.createCell(5).setCellValue(t.getQueryStatus().name());
            row.createCell(6).setCellValue(t.getTransactionDatetime().toString());
            row.createCell(7).setCellValue(t.getScreenshotPath());
        }


        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();

        return new ByteArrayInputStream(out.toByteArray());
    }
}
