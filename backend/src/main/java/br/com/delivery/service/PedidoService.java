package br.com.delivery.service;
import br.com.delivery.dto.*;import br.com.delivery.entity.*;import br.com.delivery.exception.RegraNegocioException;import br.com.delivery.repository.*;
import org.springframework.http.HttpStatus;import org.springframework.stereotype.Service;import org.springframework.transaction.annotation.Transactional;import java.util.*;import java.util.UUID;
@Service @Transactional
public class PedidoService {
 private final PedidoRepository pedidos;private final ClienteRepository clientes;private final ProdutoRepository produtos;
 public PedidoService(PedidoRepository p,ClienteRepository c,ProdutoRepository pr){pedidos=p;clientes=c;produtos=pr;}
 public List<Views.PedidoView> listar(){return pedidos.findAll().stream().map(Views.PedidoView::of).toList();}
 public Views.PedidoView buscar(Long id){return Views.PedidoView.of(pedidos.findById(id).orElseThrow(()->new RegraNegocioException("Pedido não encontrado.",HttpStatus.NOT_FOUND)));}
 public Views.PedidoView criar(PedidoRequest r){Cliente c=clientes.findById(r.clienteId()).orElseThrow(()->new RegraNegocioException("Cliente não encontrado.",HttpStatus.NOT_FOUND));if(!c.isAtivo())throw new RegraNegocioException("Cliente inativo não pode fazer pedidos.");Pedido pedido=new Pedido(UUID.randomUUID().toString().substring(0,8).toUpperCase(),c);
  Map<Long,Integer> quantidades=new LinkedHashMap<>();r.itens().forEach(i->quantidades.merge(i.produtoId(),i.quantidade(),Integer::sum));
  for(var linha:quantidades.entrySet().stream().sorted(Map.Entry.comparingByKey()).toList()){Produto p=produtos.buscarParaAtualizacao(linha.getKey()).orElseThrow(()->new RegraNegocioException("Produto "+linha.getKey()+" não encontrado.",HttpStatus.NOT_FOUND));if(!p.isAtivo())throw new RegraNegocioException("Produto "+p.getNome()+" está inativo.");if(p.getEstoque()<linha.getValue())throw new RegraNegocioException("Estoque insuficiente para "+p.getNome()+". Disponível: "+p.getEstoque()+".");p.baixar(linha.getValue());pedido.adicionar(p,linha.getValue());}
  return Views.PedidoView.of(pedidos.save(pedido));
 }
 public Views.PedidoView cancelar(Long id){Pedido p=pedidos.findById(id).orElseThrow(()->new RegraNegocioException("Pedido não encontrado.",HttpStatus.NOT_FOUND));if(p.getStatus()==Pedido.Status.CANCELADO)throw new RegraNegocioException("O pedido já foi cancelado.",HttpStatus.CONFLICT);for(ItemPedido item:p.getItens()){Produto produto=produtos.buscarParaAtualizacao(item.getProduto().getId()).orElseThrow(()->new RegraNegocioException("Produto associado ao pedido não encontrado.",HttpStatus.CONFLICT));produto.repor(item.getQuantidade());}p.cancelar();return Views.PedidoView.of(p);}
}
