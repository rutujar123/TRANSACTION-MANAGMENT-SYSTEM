package com.org.TRANSACTION_MANAGMENT_SYSTEM.dto;

public class LoginRequest {

    private String merchantId;
    private String password;

    public String getMerchantId() {
        return merchantId;
    }
 
    public void setMerchantId(String merchantId) {
        this.merchantId = merchantId;
    }
 
    public String getPassword() {
        return password;
    }
 
    public void setPassword(String password) {
        this.password = password;
    }
}
