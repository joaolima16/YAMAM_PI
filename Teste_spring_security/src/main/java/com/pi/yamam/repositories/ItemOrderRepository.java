package com.pi.yamam.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pi.yamam.domain.itemOrder.ItemOrder;
import com.pi.yamam.domain.order.Order;
import java.util.List;


public interface ItemOrderRepository extends JpaRepository<ItemOrder, Long>{
    List<ItemOrder> findByOrder(Order order);   
}
