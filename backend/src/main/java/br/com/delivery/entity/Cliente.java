package br.com.delivery.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name = "clientes")
public class Cliente {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 120) private String nome;
    @Column(nullable = false, length = 30) private String telefone;
    @Column(nullable = false, unique = true, length = 160) private String email;
    @Column(nullable = false, length = 160) private String logradouro;
    @Column(nullable = false, length = 20) private String numero;
    @Column(length = 100) private String complemento;
    @Column(nullable = false, length = 100) private String bairro;
    @Column(nullable = false, length = 100) private String cidade;
    @Column(nullable = false, length = 9) private String cep;
    @Column(nullable = false) private boolean ativo = true;
    @Column(nullable = false) private Instant criadoEm = Instant.now();
    protected Cliente() {}
    public Cliente(String nome,String telefone,String email,String logradouro,String numero,String complemento,String bairro,String cidade,String cep) { atualizar(nome,telefone,email,logradouro,numero,complemento,bairro,cidade,cep); }
    public void atualizar(String nome,String telefone,String email,String logradouro,String numero,String complemento,String bairro,String cidade,String cep) { this.nome=nome;this.telefone=telefone;this.email=email;this.logradouro=logradouro;this.numero=numero;this.complemento=complemento;this.bairro=bairro;this.cidade=cidade;this.cep=cep; }
    public void inativar(){ativo=false;}
    public Long getId(){return id;} public String getNome(){return nome;} public String getTelefone(){return telefone;} public String getEmail(){return email;} public String getLogradouro(){return logradouro;} public String getNumero(){return numero;} public String getComplemento(){return complemento;} public String getBairro(){return bairro;} public String getCidade(){return cidade;} public String getCep(){return cep;} public boolean isAtivo(){return ativo;} public Instant getCriadoEm(){return criadoEm;}
}
