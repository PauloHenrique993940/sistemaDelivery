package br.com.delivery.dto;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
public record ProdutoRequest(@NotBlank @Size(max=120) String nome,@NotBlank @Size(max=500) String descricao,@NotBlank String categoria,@NotNull @DecimalMin("0.00") BigDecimal preco,@Min(0) int estoque,String imagemUrl) {}
