package com.pi.yamam.repositories;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

import com.pi.yamam.domain.order.Order;
import com.pi.yamam.domain.client.Client;
import java.util.List;



public interface OrderRepository extends JpaRepository<Order, Long>{
    List<Order> findByClient(Client client , Sort sort);
}
