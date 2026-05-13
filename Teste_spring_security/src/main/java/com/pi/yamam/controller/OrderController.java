package com.pi.yamam.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pi.yamam.domain.order.Order;
import com.pi.yamam.domain.order.OrderDTO;
import com.pi.yamam.domain.order.StatusOrderDTO;
import com.pi.yamam.repositories.OrderRepository;
import com.pi.yamam.service.OrderService;

@RestController
@RequestMapping("order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/orders/{id}")
    public ResponseEntity<List<Order>> getOrders(@PathVariable Long id) {
        System.out.println(id);
        List<Order> lsOrders = orderService.getOrders(id);
        return ResponseEntity.ok(lsOrders);
    }

    @PostMapping
    public ResponseEntity<Order> insertOrder(@RequestBody OrderDTO orderDTO) {

        Order order = orderService.createOrder(orderDTO.clientId(), orderDTO.addressId(), orderDTO.lsItems(),orderDTO.methodPayment(),
                orderDTO.frete());
        return ResponseEntity.ok(order);
    }

    @PutMapping({ "/{id}" })
    public ResponseEntity<Order> updateStatusOrder(@PathVariable Long id, @RequestBody StatusOrderDTO statusOrderDTO) {

        Order order = orderService.updateStatusOrder(id, statusOrderDTO);
        return ResponseEntity.ok(order);
    }
    @GetMapping("/all")
    public List<Order> getAllOrders(){
        return orderRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }
}
