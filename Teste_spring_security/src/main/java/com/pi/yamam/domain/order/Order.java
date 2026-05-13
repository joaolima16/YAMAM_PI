package com.pi.yamam.domain.order;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.pi.yamam.domain.client.Client;
import com.pi.yamam.domain.client.Address.Address;
import com.pi.yamam.domain.itemOrder.ItemOrder;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "orders")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(of = "id")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime dateOrder = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    private StatusOrder statusOrder;

    @ManyToOne
    private Address address;

    @ManyToOne
    private Client client;

    @JsonIgnore
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    private List<ItemOrder> itemsOrder = new ArrayList<>();

    private BigDecimal frete;

    @Enumerated(EnumType.STRING)
    private MethodPaymentOrder methodPaymentOrder;

    private BigDecimal totalPrice;


}
