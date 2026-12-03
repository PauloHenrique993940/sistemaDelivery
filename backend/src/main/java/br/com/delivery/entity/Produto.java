package br.com.delivery.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity @Table(name="produtos")
public class Produto {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=120) private String nome;
    @Column(nullable=false,length=500) private String descricao;
    @Column(nullable=false,length=80) private String categoria;
    @Column(nullable=false,precision=10,scale=2) private BigDecimal preco;
    @Column(nullable=false) private int estoque;
    @Column(length=500) private String imagemUrl;
    @Column(nullable=false) private boolean ativo=true;
    protected Produto(){}
    public Produto(String nome,String descricao,String categoria,BigDecimal preco,int estoque,String imagemUrl){atualizar(nome,descricao,categoria,preco,estoque,imagemUrl);}
    public void atualizar(String nome,String descricao,String categoria,BigDecimal preco,int estoque,String imagemUrl){this.nome=nome;this.descricao=descricao;this.categoria=categoria;this.preco=preco;this.estoque=estoque;this.imagemUrl=imagemUrl;}
    public void baixar(int quantidade){this.estoque-=quantidade;} public void repor(int quantidade){this.estoque+=quantidade;} public void inativar(){ativo=false;}
    public Long getId(){return id;} public String getNome(){return nome;} public String getDescricao(){return descricao;} public String getCategoria(){return categoria;} public BigDecimal getPreco(){return preco;} public int getEstoque(){return estoque;} public String getImagemUrl(){return imagemUrl;} public boolean isAtivo(){return ativo;}
}
