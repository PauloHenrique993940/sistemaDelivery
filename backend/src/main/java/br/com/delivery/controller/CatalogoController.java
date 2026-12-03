package br.com.delivery.controller;

import br.com.delivery.dto.ClienteRequest;
import br.com.delivery.dto.ProdutoRequest;
import br.com.delivery.dto.Views;
import br.com.delivery.service.CatalogoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@Tag(name = "Catálogo", description = "Clientes e produtos disponíveis no delivery")
public class CatalogoController {

    private final CatalogoService service;

    public CatalogoController(CatalogoService service) {
        this.service = service;
    }

    @GetMapping("/clientes")
    @Operation(summary = "Lista clientes")
    public List<Views.ClienteView> clientes() {
        return service.clientes();
    }

    @GetMapping("/clientes/{id}")
    @Operation(summary = "Busca cliente por ID")
    @ApiResponses({@ApiResponse(responseCode = "200", description = "Cliente encontrado"), @ApiResponse(responseCode = "404", description = "Cliente não encontrado")})
    public Views.ClienteView cliente(@PathVariable Long id) {
        return service.cliente(id);
    }

    @PostMapping("/clientes")
    @Operation(summary = "Cadastra cliente")
    @ApiResponses({@ApiResponse(responseCode = "201", description = "Cliente criado"), @ApiResponse(responseCode = "409", description = "E-mail já cadastrado")})
    public ResponseEntity<Views.ClienteView> criarCliente(@Valid @RequestBody ClienteRequest request) {
        return ResponseEntity.status(201).body(service.salvarCliente(request));
    }

    @PutMapping("/clientes/{id}")
    @Operation(summary = "Atualiza cliente")
    public Views.ClienteView atualizarCliente(@PathVariable Long id, @Valid @RequestBody ClienteRequest request) {
        return service.atualizarCliente(id, request);
    }

    @DeleteMapping("/clientes/{id}")
    @Operation(summary = "Inativa cliente")
    @ApiResponse(responseCode = "204", description = "Cliente inativado")
    public ResponseEntity<Void> excluirCliente(@PathVariable Long id) {
        service.excluirCliente(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/produtos")
    @Operation(summary = "Lista produtos")
    public List<Views.ProdutoView> produtos() {
        return service.produtos();
    }

    @GetMapping("/produtos/{id}")
    @Operation(summary = "Busca produto por ID")
    public Views.ProdutoView produto(@PathVariable Long id) {
        return service.produto(id);
    }

    @PostMapping("/produtos")
    @Operation(summary = "Cadastra produto")
    @ApiResponse(responseCode = "201", description = "Produto criado")
    public ResponseEntity<Views.ProdutoView> criarProduto(@Valid @RequestBody ProdutoRequest request) {
        return ResponseEntity.status(201).body(service.salvarProduto(request));
    }

    @PutMapping("/produtos/{id}")
    @Operation(summary = "Atualiza produto")
    public Views.ProdutoView atualizarProduto(@PathVariable Long id, @Valid @RequestBody ProdutoRequest request) {
        return service.atualizarProduto(id, request);
    }

    @DeleteMapping("/produtos/{id}")
    @Operation(summary = "Inativa produto")
    @ApiResponse(responseCode = "204", description = "Produto inativado")
    public ResponseEntity<Void> excluirProduto(@PathVariable Long id) {
        service.excluirProduto(id);
        return ResponseEntity.noContent().build();
    }
}
