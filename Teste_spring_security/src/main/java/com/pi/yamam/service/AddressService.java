package com.pi.yamam.service;

import java.util.List;

import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.pi.yamam.domain.client.Client;
import com.pi.yamam.domain.client.Address.Address;
import com.pi.yamam.domain.client.Address.AddressDTO;
import com.pi.yamam.domain.client.Address.TypeAddress;
import com.pi.yamam.repositories.AddressRepository;
import com.pi.yamam.repositories.ClientRepository;

@Service
public class AddressService {

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private ClientRepository clientRepository;

    public Address insertAddress(Long clientId, AddressDTO addressDTO) {
        Client client = clientRepository.findById(clientId).orElseThrow(() -> new RuntimeException("Client not found"));

        
        if (addressDTO.isMain() && addressDTO.typeAddress() == TypeAddress.DELIVERY) {
            List<Address> existingMainAdress = addressRepository.findByClientAndIsMainTrueAndTypeAddress(client, addressDTO.typeAddress());

            if (!existingMainAdress.isEmpty()) {
                existingMainAdress.forEach(mainAddress -> {
                    mainAddress.setMain(false);
                    addressRepository.save(mainAddress);
                });

            }

        }
        Address address = new Address(addressDTO.cep(), addressDTO.logradouro(), addressDTO.number(),
                addressDTO.state(), addressDTO.uf(), addressDTO.isMain(), addressDTO.typeAddress(), client);
        Address newAddress = addressRepository.save(address);

        return newAddress;
    }

    public Address insertAddress(Client client, AddressDTO addressDTO) {

        if (addressDTO.isMain() && addressDTO.typeAddress() == TypeAddress.DELIVERY) {
            List<Address> existingMainAdress = addressRepository.findByClientAndIsMainTrueAndTypeAddress(client,
                    addressDTO.typeAddress());
            if (existingMainAdress.isEmpty()) {
                existingMainAdress.forEach(mainAddress -> {
                    mainAddress.setMain(false);
    
                    addressRepository.save(mainAddress);
                });

            }

        }
        Address address = new Address(addressDTO.cep(), addressDTO.logradouro(), addressDTO.number(),
                addressDTO.state(), addressDTO.uf(), addressDTO.isMain(), addressDTO.typeAddress(), client);

        Address newAddress = addressRepository.save(address);

        return newAddress;
    }

    public List<Address> getAddresses(Long clientId) {
        Client client = clientRepository.findById(clientId).orElseThrow(() -> new RuntimeException("Client not found"));
        return addressRepository.findByClient(client);
    }

    public void insertAllAddress(List<AddressDTO> lsAddress, Long clientId) {

        for (AddressDTO addressDTO : lsAddress) {

            insertAddress(clientId, addressDTO);
        }
    }
}
