package br.com.delivery.dto;
import jakarta.validation.constraints.*;
public record ClienteRequest(@NotBlank @Size(max=120) String nome,@NotBlank @Size(max=30) String telefone,@NotBlank @Email @Size(max=160) String email,@NotBlank String logradouro,@NotBlank String numero,String complemento,@NotBlank String bairro,@NotBlank String cidade,@NotBlank @Size(max=9) String cep) {}
