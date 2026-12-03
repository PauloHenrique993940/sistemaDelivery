package br.com.delivery.dto;
import br.com.delivery.entity.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
public final class Views {
 private Views(){}
 public record ClienteView(Long id,String nome,String telefone,String email,String logradouro,String numero,String complemento,String bairro,String cidade,String cep,boolean ativo){public static ClienteView of(Cliente c){return new ClienteView(c.getId(),c.getNome(),c.getTelefone(),c.getEmail(),c.getLogradouro(),c.getNumero(),c.getComplemento(),c.getBairro(),c.getCidade(),c.getCep(),c.isAtivo());}}
 public record ProdutoView(Long id,String nome,String descricao,String categoria,BigDecimal preco,int estoque,String imagemUrl,boolean ativo){public static ProdutoView of(Produto p){return new ProdutoView(p.getId(),p.getNome(),p.getDescricao(),p.getCategoria(),p.getPreco(),p.getEstoque(),p.getImagemUrl(),p.isAtivo());}}
 public record ItemView(Long produtoId,String nome,int quantidade,BigDecimal precoUnitario,BigDecimal subtotal){public static ItemView of(ItemPedido i){return new ItemView(i.getProduto().getId(),i.getNomeProduto(),i.getQuantidade(),i.getPrecoUnitario(),i.getSubtotal());}}
 public record PedidoView(Long id,String codigo,ClienteView cliente,List<ItemView> itens,BigDecimal total,Pedido.Status status,Instant criadoEm){public static PedidoView of(Pedido p){return new PedidoView(p.getId(),p.getCodigo(),ClienteView.of(p.getCliente()),p.getItens().stream().map(ItemView::of).toList(),p.getTotal(),p.getStatus(),p.getCriadoEm());}}
}
