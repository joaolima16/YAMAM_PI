package com.pi.yamam.repositories;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.pi.yamam.domain.client.Address.Address;
import com.pi.yamam.domain.client.Address.TypeAddress;
import com.pi.yamam.domain.client.Client;
import java.util.List;


public interface AddressRepository extends JpaRepository<Address, Long> {
    List<Address> findByClient(Client client);
    List<Address> findByClientAndIsMainTrueAndTypeAddress(Client client, TypeAddress typeAddress);
    Address findByClientId(Client client);
}
