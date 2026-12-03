package br.com.delivery.controller;

import br.com.delivery.dto.PedidoRequest;
import br.com.delivery.dto.Views;
import br.com.delivery.service.PedidoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/pedidos")
@Tag(name = "Pedidos", description = "Criação, consulta e cancelamento de pedidos")
public class PedidoController {

    private final PedidoService service;

    public PedidoController(PedidoService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Lista pedidos")
    public List<Views.PedidoView> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Busca pedido por ID")
    @ApiResponse(responseCode = "404", description = "Pedido não encontrado")
    public Views.PedidoView buscar(@PathVariable Long id) {
        return service.buscar(id);
    }

    @PostMapping
    @Operation(summary = "Cria pedido", description = "Calcula preços, total e baixa de estoque no servidor.")
    @ApiResponses({@ApiResponse(responseCode = "201", description = "Pedido criado"), @ApiResponse(responseCode = "400", description = "Dados inválidos ou estoque insuficiente")})
    public ResponseEntity<Views.PedidoView> criar(@Valid @RequestBody PedidoRequest request) {
        return ResponseEntity.status(201).body(service.criar(request));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Cancela pedido", description = "A única alteração de status disponível é CONFIRMADO para CANCELADO.")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Pedido cancelado"), @ApiResponse(responseCode = "409", description = "Pedido já cancelado")})
    public Views.PedidoView cancelar(@PathVariable Long id, @RequestBody StatusRequest request) {
        if (!"CANCELADO".equals(request.status())) {
            throw new br.com.delivery.exception.RegraNegocioException("O único status disponível para alteração é CANCELADO.");
        }
        return service.cancelar(id);
    }

    public record StatusRequest(String status) {
    }
}
