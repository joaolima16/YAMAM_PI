package com.pi.yamam.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.pi.yamam.domain.client.Client;
import com.pi.yamam.domain.client.Address.Address;
import com.pi.yamam.domain.itemOrder.ItemOrder;
import com.pi.yamam.domain.itemOrder.ItemOrderDTO;
import com.pi.yamam.domain.order.MethodPaymentOrder;
import com.pi.yamam.domain.order.Order;
import com.pi.yamam.domain.order.StatusOrder;
import com.pi.yamam.domain.order.StatusOrderDTO;
import com.pi.yamam.domain.product.Product;
import com.pi.yamam.repositories.AddressRepository;
import com.pi.yamam.repositories.ClientRepository;
import com.pi.yamam.repositories.OrderRepository;
import com.pi.yamam.repositories.ProductRepository;

import jakarta.transaction.Transactional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ItemOrderService itemOrderService;

    @Transactional
    public Order createOrder(Long clientId, Long addressId, List<ItemOrderDTO> lsIdProducts,MethodPaymentOrder methodPaymentOrder,
            BigDecimal frete) {
        Order order = new Order();
        Client client = clientRepository.findById(clientId).orElseThrow(() -> new RuntimeException("User not found"));
        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new RuntimeException("Address not found"));

        List<ItemOrder> itensOrder = lsIdProducts.stream().map((request) -> {
            Product product = productRepository.findById(request.id())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            return new ItemOrder(null, null, product, request.quantity(), product.getPrice());
        }).collect(Collectors.toList());

        BigDecimal totalPrice = itensOrder.stream()
                .map(ItemOrder::getTotalPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .add(frete);

        order.setStatusOrder(StatusOrder.AGUARDANDO_PAGAMENTO);
        order.setClient(client);
        order.setAddress(address);
        order.setMethodPaymentOrder(methodPaymentOrder);
        order.setItemsOrder(itensOrder);
        order.setTotalPrice(totalPrice);
        order.setFrete(frete);

        orderRepository.save(order);

        itemOrderService.insertItemsOrder(itensOrder, order);

        return order;
    }

    @Transactional
    public List<Order> getOrders(Long idClient) {
        Client client = clientRepository.findById(idClient).orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findByClient(client, Sort.by(Sort.Direction.DESC, "id"));
    }

    @Transactional
    public Order updateStatusOrder(Long id, StatusOrderDTO statusOrderDTO) {
        Order order = orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatusOrder(statusOrderDTO.statusOrder());
        orderRepository.save(order);
        return order;
    }

}
