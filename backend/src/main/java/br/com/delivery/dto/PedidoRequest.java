package br.com.delivery.dto;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;
public record PedidoRequest(@NotNull Long clienteId,@NotEmpty List<@Valid ItemRequest> itens) { public record ItemRequest(@NotNull Long produtoId,@Positive int quantidade){} }
