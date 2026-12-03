package br.com.delivery.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity @Table(name="pedidos")
public class Pedido {
    public enum Status { CONFIRMADO, CANCELADO }
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,unique=true,length=20) private String codigo;
    @ManyToOne(fetch=FetchType.LAZY,optional=false) @JoinColumn(name="cliente_id") private Cliente cliente;
    @Column(nullable=false,precision=12,scale=2) private BigDecimal total;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private Status status=Status.CONFIRMADO;
    @Column(nullable=false) private Instant criadoEm=Instant.now();
    @OneToMany(mappedBy="pedido",cascade=CascadeType.ALL,orphanRemoval=true) private List<ItemPedido> itens=new ArrayList<>();
    protected Pedido(){}
    public Pedido(String codigo,Cliente cliente){this.codigo=codigo;this.cliente=cliente;this.total=BigDecimal.ZERO;}
    public void adicionar(Produto produto,int quantidade){ItemPedido item=new ItemPedido(this,produto,quantidade,produto.getPreco());itens.add(item);total=total.add(item.getSubtotal());}
    public void cancelar(){status=Status.CANCELADO;}
    public Long getId(){return id;} public String getCodigo(){return codigo;} public Cliente getCliente(){return cliente;} public BigDecimal getTotal(){return total;} public Status getStatus(){return status;} public Instant getCriadoEm(){return criadoEm;} public List<ItemPedido> getItens(){return itens;}
}
