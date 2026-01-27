//package com.org.TRANSACTION_MANAGMENT_SYSTEM.repository;
//
//import java.util.List;
//
//import org.springframework.data.jpa.repository.JpaRepository;
//
//import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;
//
//public interface TransactionTicketRepository
//        extends JpaRepository<TransactionTicket, String> {
//
//    List<TransactionTicket> findByMerchantId(String merchantId);
//}
package com.org.TRANSACTION_MANAGMENT_SYSTEM.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.org.TRANSACTION_MANAGMENT_SYSTEM.model.TransactionTicket;

public interface TransactionTicketRepository
        extends JpaRepository<TransactionTicket, String> {

    // 🔁 EXISTING
    List<TransactionTicket> findByMerchantId(String merchantId);

    // 🔴 ADDED: main + sub merchant tickets
    List<TransactionTicket> findByMerchantIdOrRaisedByMerchantId(
            String merchantId,
            String raisedByMerchantId
    );
    // ✅ Dropdown साठी MAIN + SUB merchant ids
    @Query("""
        select distinct t.raisedByMerchantId
        from TransactionTicket t
        where t.merchantId = :merchantId
    """)
    List<String> findDropdownMerchantIds(@Param("merchantId") String merchantId);
}
