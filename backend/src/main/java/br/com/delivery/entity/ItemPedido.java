package br.com.delivery.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity @Table(name="itens_pedido")
public class ItemPedido {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="pedido_id") private Pedido pedido;
    @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="produto_id") private Produto produto;
    @Column(nullable=false,length=120) private String nomeProduto;
    @Column(nullable=false) private int quantidade;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal precoUnitario;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal subtotal;
    protected ItemPedido(){}
    public ItemPedido(Pedido pedido,Produto produto,int quantidade,BigDecimal preco){this.pedido=pedido;this.produto=produto;this.nomeProduto=produto.getNome();this.quantidade=quantidade;this.precoUnitario=preco;this.subtotal=preco.multiply(BigDecimal.valueOf(quantidade));}
    public Long getId(){return id;} public Produto getProduto(){return produto;} public String getNomeProduto(){return nomeProduto;} public int getQuantidade(){return quantidade;} public BigDecimal getPrecoUnitario(){return precoUnitario;} public BigDecimal getSubtotal(){return subtotal;}
}
