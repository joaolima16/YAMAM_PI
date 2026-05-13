package com.pi.yamam.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pi.yamam.domain.itemOrder.ItemOrder;
import com.pi.yamam.domain.order.Order;
import com.pi.yamam.repositories.ItemOrderRepository;
import com.pi.yamam.repositories.OrderRepository;

import jakarta.transaction.Transactional;

@Service
public class ItemOrderService {

    @Autowired
    private ItemOrderRepository itemOrderRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Transactional
    public void insertItemsOrder(List<ItemOrder> itensOrder, Order order) {
        for (ItemOrder itemOrder : itensOrder) {
            itemOrder.setOrder(order);
            itemOrderRepository.save(itemOrder);
        }
    }

    @Transactional
    public List<ItemOrder> getItemsOrders(Long idOrder) {
        Order order = orderRepository.findById(idOrder).orElseThrow(() -> new RuntimeException("Order not found"));
        List<ItemOrder> itemOrders = itemOrderRepository.findByOrder(order);

        return itemOrders;
    }

}
