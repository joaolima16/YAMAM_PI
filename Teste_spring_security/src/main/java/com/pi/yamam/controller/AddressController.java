package com.pi.yamam.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pi.yamam.domain.client.Address.Address;
import com.pi.yamam.domain.client.Address.AddressDTO;
import com.pi.yamam.repositories.AddressRepository;
import com.pi.yamam.service.AddressService;

@RestController
@RequestMapping("/address")
public class AddressController {

    @Autowired
    private AddressService addressService;


    @Autowired
    private AddressRepository addressRepository;

    @GetMapping("/one/{id}")
    public ResponseEntity getAddress(@PathVariable Long id){
        Address address = addressRepository.findById(id).orElseThrow(() -> new RuntimeException("Address not found"));
        return ResponseEntity.ok(address);
    }
    @PostMapping({"/{id}"})
    public ResponseEntity<Address> insertAddress(@PathVariable Long id, @RequestBody AddressDTO addressDTO) {
        Address address = addressService.insertAddress(id, addressDTO);

        return ResponseEntity.ok(address);
    }
    @GetMapping("/{id}")
    public List<Address> getAddresses(@PathVariable Long id){
        return addressService.getAddresses(id);
    }
    @PostMapping("/all/{id}")
    public ResponseEntity insertAddresses(@PathVariable Long id, @RequestBody List<AddressDTO> addresses){
        addressService.insertAllAddress(addresses, id);
        return ResponseEntity.ok("Addresses saved");
    }
}