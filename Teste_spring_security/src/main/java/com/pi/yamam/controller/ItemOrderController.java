package com.pi.yamam.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pi.yamam.service.ItemOrderService;

@RestController
@RequestMapping("itemorder")
public class ItemOrderController {

    @Autowired
    private ItemOrderService itemOrderService;

    @GetMapping("/{id}")
    public ResponseEntity getItemsOrder(@PathVariable Long id) {
        return ResponseEntity.ok(itemOrderService.getItemsOrders(id));
    }
}
