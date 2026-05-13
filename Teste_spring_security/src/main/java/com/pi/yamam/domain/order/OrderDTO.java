package com.pi.yamam.domain.order;

import java.math.BigDecimal;
import java.util.List;

import com.pi.yamam.domain.itemOrder.ItemOrderDTO;

public record OrderDTO(Long clientId, Long addressId, List<ItemOrderDTO> lsItems, MethodPaymentOrder methodPayment,BigDecimal frete) {
    
}
