package br.com.delivery.service;

import br.com.delivery.dto.PedidoRequest;
import br.com.delivery.entity.Cliente;
import br.com.delivery.entity.Pedido;
import br.com.delivery.entity.Produto;
import br.com.delivery.exception.RegraNegocioException;
import br.com.delivery.repository.ClienteRepository;
import br.com.delivery.repository.PedidoRepository;
import br.com.delivery.repository.ProdutoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class PedidoServiceTest {

    private PedidoRepository pedidos;
    private ClienteRepository clientes;
    private ProdutoRepository produtos;
    private PedidoService service;
    private Cliente cliente;

    @BeforeEach
    void setUp() {
        pedidos = mock(PedidoRepository.class);
        clientes = mock(ClienteRepository.class);
        produtos = mock(ProdutoRepository.class);
        service = new PedidoService(pedidos, clientes, produtos);
        cliente = new Cliente(
                "Marina Oliveira",
                "(54) 99911-2233",
                "marina@example.com",
                "Rua das Flores",
                "120",
                null,
                "Centro",
                "Caxias do Sul",
                "95020-100"
        );
    }

    @Test
    void deveCriarPedidoSomandoItensDuplicadosEBaixandoEstoque() {
        Produto produto = new Produto(
                "Burger da Casa",
                "Hambúrguer artesanal",
                "Hambúrgueres",
                new BigDecimal("32.90"),
                5,
                null
        );

        when(clientes.findById(1L)).thenReturn(Optional.of(cliente));
        when(produtos.buscarParaAtualizacao(10L)).thenReturn(Optional.of(produto));
        when(pedidos.save(any(Pedido.class))).thenAnswer(invocation -> invocation.getArgument(0));

        PedidoRequest request = new PedidoRequest(
                1L,
                List.of(
                        new PedidoRequest.ItemRequest(10L, 2),
                        new PedidoRequest.ItemRequest(10L, 1)
                )
        );

        var response = service.criar(request);

        assertThat(produto.getEstoque()).isEqualTo(2);
        assertThat(response.itens()).hasSize(1);
        assertThat(response.itens().getFirst().quantidade()).isEqualTo(3);
        assertThat(response.total()).isEqualByComparingTo("98.70");
    }

    @Test
    void naoDeveCriarPedidoQuandoEstoqueForInsuficiente() {
        Produto produto = new Produto(
                "Brownie",
                "Brownie de chocolate",
                "Sobremesas",
                new BigDecimal("12.00"),
                1,
                null
        );

        when(clientes.findById(1L)).thenReturn(Optional.of(cliente));
        when(produtos.buscarParaAtualizacao(10L)).thenReturn(Optional.of(produto));

        PedidoRequest request = new PedidoRequest(
                1L,
                List.of(new PedidoRequest.ItemRequest(10L, 2))
        );

        assertThatThrownBy(() -> service.criar(request))
                .isInstanceOf(RegraNegocioException.class)
                .hasMessageContaining("Estoque insuficiente");

        assertThat(produto.getEstoque()).isEqualTo(1);
        verify(pedidos, never()).save(any());
    }

    @Test
    void deveEstornarEstoqueAoCancelarPedido() {
        Produto produto = mock(Produto.class);
        when(produto.getId()).thenReturn(10L);
        when(produto.getNome()).thenReturn("Burger da Casa");
        when(produto.getPreco()).thenReturn(new BigDecimal("32.90"));

        Pedido pedido = new Pedido("ABC12345", cliente);
        pedido.adicionar(produto, 2);

        when(pedidos.findById(1L)).thenReturn(Optional.of(pedido));
        when(produtos.buscarParaAtualizacao(10L)).thenReturn(Optional.of(produto));

        var response = service.cancelar(1L);

        assertThat(response.status()).isEqualTo(Pedido.Status.CANCELADO);
        verify(produto).repor(2);
    }
}
