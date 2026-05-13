package com.pi.yamam.domain.client.Address;

public record AddressDTO(String cep, String logradouro, int number, String state,String uf, boolean isMain,TypeAddress typeAddress) {
 
    
}
