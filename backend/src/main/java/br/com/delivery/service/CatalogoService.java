package br.com.delivery.service;
import br.com.delivery.dto.*;import br.com.delivery.entity.*;import br.com.delivery.exception.RegraNegocioException;import br.com.delivery.repository.*;
import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;import java.util.*;
@Service @Transactional
public class CatalogoService {
 private final ClienteRepository clientes;private final ProdutoRepository produtos;
 public CatalogoService(ClienteRepository c,ProdutoRepository p){clientes=c;produtos=p;}
 public List<Views.ClienteView> clientes(){return clientes.findAll().stream().map(Views.ClienteView::of).toList();}
 public Views.ClienteView cliente(Long id){return Views.ClienteView.of(clientes.findById(id).orElseThrow(()->new RegraNegocioException("Cliente não encontrado.",org.springframework.http.HttpStatus.NOT_FOUND)));}
 public Views.ClienteView salvarCliente(ClienteRequest r){if(clientes.existsByEmailIgnoreCase(r.email()))throw new RegraNegocioException("Já existe um cliente com este e-mail.",org.springframework.http.HttpStatus.CONFLICT);return Views.ClienteView.of(clientes.save(new Cliente(r.nome(),r.telefone(),r.email(),r.logradouro(),r.numero(),r.complemento(),r.bairro(),r.cidade(),r.cep())));}
 public Views.ClienteView atualizarCliente(Long id,ClienteRequest r){Cliente c=clientes.findById(id).orElseThrow(()->new RegraNegocioException("Cliente não encontrado.",org.springframework.http.HttpStatus.NOT_FOUND));if(!c.getEmail().equalsIgnoreCase(r.email())&&clientes.existsByEmailIgnoreCase(r.email()))throw new RegraNegocioException("Já existe um cliente com este e-mail.",org.springframework.http.HttpStatus.CONFLICT);c.atualizar(r.nome(),r.telefone(),r.email(),r.logradouro(),r.numero(),r.complemento(),r.bairro(),r.cidade(),r.cep());return Views.ClienteView.of(c);}
 public void excluirCliente(Long id){Cliente c=clientes.findById(id).orElseThrow(()->new RegraNegocioException("Cliente não encontrado.",org.springframework.http.HttpStatus.NOT_FOUND));c.inativar();}
 public List<Views.ProdutoView> produtos(){return produtos.findAll().stream().map(Views.ProdutoView::of).toList();}
 public Views.ProdutoView produto(Long id){return Views.ProdutoView.of(produtos.findById(id).orElseThrow(()->new RegraNegocioException("Produto não encontrado.",org.springframework.http.HttpStatus.NOT_FOUND)));}
 public Views.ProdutoView salvarProduto(ProdutoRequest r){return Views.ProdutoView.of(produtos.save(new Produto(r.nome(),r.descricao(),r.categoria(),r.preco(),r.estoque(),r.imagemUrl())));}
 public Views.ProdutoView atualizarProduto(Long id,ProdutoRequest r){Produto p=produtos.findById(id).orElseThrow(()->new RegraNegocioException("Produto não encontrado.",org.springframework.http.HttpStatus.NOT_FOUND));p.atualizar(r.nome(),r.descricao(),r.categoria(),r.preco(),r.estoque(),r.imagemUrl());return Views.ProdutoView.of(p);}
 public void excluirProduto(Long id){Produto p=produtos.findById(id).orElseThrow(()->new RegraNegocioException("Produto não encontrado.",org.springframework.http.HttpStatus.NOT_FOUND));p.inativar();}
}
