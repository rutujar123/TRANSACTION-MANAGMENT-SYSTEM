//package com.org.TRANSACTION_MANAGMENT_SYSTEM.model;
//
//import java.math.BigDecimal;
//import java.time.LocalDateTime;
//
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.BankStatus;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.MovinoStatus;
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.QueryStatus;
//
//import jakarta.persistence.Column;
//import jakarta.persistence.Entity;
//import jakarta.persistence.EnumType;
//import jakarta.persistence.Enumerated;
//import jakarta.persistence.Id;
//import jakarta.persistence.Table;
//
//@Entity
//@Table(name = "transaction_ticket")
//public class TransactionTicket {
//
//	@Id
//	@Column(name = "movino_order_id")
//	private String movinoOrderId;
//
//	public String getMovinoOrderId() {
//		return movinoOrderId;
//	}
//
//	public void setMovinoOrderId(String movinoOrderId) {
//		this.movinoOrderId = movinoOrderId;
//	}
//
//	public String getMerchantId() {
//		return merchantId;
//	}
//
//	public void setMerchantId(String merchantId) {
//		this.merchantId = merchantId;
//	}
//
//	public LocalDateTime getTransactionDatetime() {
//		return transactionDatetime;
//	}
//
//	public void setTransactionDatetime(LocalDateTime transactionDatetime) {
//		this.transactionDatetime = transactionDatetime;
//	}
//
//	public BigDecimal getTransactionAmount() {
//		return transactionAmount;
//	}
//
//	public void setTransactionAmount(BigDecimal transactionAmount) {
//		this.transactionAmount = transactionAmount;
//	}
//
//	public MovinoStatus getMovinoStatus() {
//		return movinoStatus;
//	}
//
//	public void setMovinoStatus(MovinoStatus movinoStatus) {
//		this.movinoStatus = movinoStatus;
//	}
//
//	public String getScreenshotPath() {
//		return screenshotPath;
//	}
//
//	public void setScreenshotPath(String screenshotPath) {
//		this.screenshotPath = screenshotPath;
//	}
//
//	public BankStatus getBankStatus() {
//		return bankStatus;
//	}
//
//	public void setBankStatus(BankStatus bankStatus) {
//		this.bankStatus = bankStatus;
//	}
//
//	public QueryStatus getQueryStatus() {
//		return queryStatus;
//	}
//
//	public void setQueryStatus(QueryStatus queryStatus) {
//		this.queryStatus = queryStatus;
//	}
//
//	public LocalDateTime getCreatedAt() {
//		return createdAt;
//	}
//
//	public void setCreatedAt(LocalDateTime createdAt) {
//		this.createdAt = createdAt;
//	}
//
//	@Column(name = "merchant_id")
//	private String merchantId;
//
//	@Column(name = "transaction_datetime")
//	private LocalDateTime transactionDatetime;
//
//	@Column(name = "transaction_amount")
//	private BigDecimal transactionAmount;
//
//	@Enumerated(EnumType.STRING)
//	@Column(name = "movino_status")
//	private MovinoStatus movinoStatus;
//
//	@Column(name = "screenshot_path")
//	private String screenshotPath;
//
//	@Enumerated(EnumType.STRING)
//	@Column(name = "bank_status")
//	private BankStatus bankStatus;
//
//	@Enumerated(EnumType.STRING)
//	@Column(name = "query_status")
//	private QueryStatus queryStatus;
//
//	@Column(name = "created_at")
//	private LocalDateTime createdAt;
//
//	// getters & setters
//}


package com.org.TRANSACTION_MANAGMENT_SYSTEM.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.BankStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.MovinoStatus;
import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.enums.QueryStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "transaction_ticket")
public class TransactionTicket {

    @Id
    @Column(name = "movino_order_id")
    private String movinoOrderId;

    // 🔴 MAIN MERCHANT (login merchant)
    @Column(name = "merchant_id")
    private String merchantId;

    // 🔴 ADDED: who raised the ticket (Main / Sub)
    @Column(name = "raised_by_merchant_id")
    private String raisedByMerchantId;

    @Column(name = "transaction_datetime")
    private LocalDateTime transactionDatetime;

    @Column(name = "transaction_amount")
    private BigDecimal transactionAmount;

    @Enumerated(EnumType.STRING)
    @Column(name = "movino_status")
    private MovinoStatus movinoStatus;

    @Column(name = "screenshot_path")
    private String screenshotPath;

    @Enumerated(EnumType.STRING)
    @Column(name = "bank_status")
    private BankStatus bankStatus;

    @Enumerated(EnumType.STRING)
    @Column(name = "query_status")
    private QueryStatus queryStatus;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    // ---------- getters & setters ----------

    public String getMovinoOrderId() {
        return movinoOrderId;
    }

    public void setMovinoOrderId(String movinoOrderId) {
        this.movinoOrderId = movinoOrderId;
    }

    public String getMerchantId() {
        return merchantId;
    }

    public void setMerchantId(String merchantId) {
        this.merchantId = merchantId;
    }

    // 🔴 ADDED
    public String getRaisedByMerchantId() {
        return raisedByMerchantId;
    }

    // 🔴 ADDED
    public void setRaisedByMerchantId(String raisedByMerchantId) {
        this.raisedByMerchantId = raisedByMerchantId;
    }

    public LocalDateTime getTransactionDatetime() {
        return transactionDatetime;
    }

    public void setTransactionDatetime(LocalDateTime transactionDatetime) {
        this.transactionDatetime = transactionDatetime;
    }

    public BigDecimal getTransactionAmount() {
        return transactionAmount;
    }

    public void setTransactionAmount(BigDecimal transactionAmount) {
        this.transactionAmount = transactionAmount;
    }

    public MovinoStatus getMovinoStatus() {
        return movinoStatus;
    }

    public void setMovinoStatus(MovinoStatus movinoStatus) {
        this.movinoStatus = movinoStatus;
    }

    public String getScreenshotPath() {
        return screenshotPath;
    }

    public void setScreenshotPath(String screenshotPath) {
        this.screenshotPath = screenshotPath;
    }

    public BankStatus getBankStatus() {
        return bankStatus;
    }

    public void setBankStatus(BankStatus bankStatus) {
        this.bankStatus = bankStatus;
    }

    public QueryStatus getQueryStatus() {
        return queryStatus;
    }

    public void setQueryStatus(QueryStatus queryStatus) {
        this.queryStatus = queryStatus;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
