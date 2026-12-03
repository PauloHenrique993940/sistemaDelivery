package br.com.delivery.repository;
import br.com.delivery.entity.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.EntityGraph;
import java.util.List;
import java.util.Optional;
public interface PedidoRepository extends JpaRepository<Pedido,Long>{@Override @EntityGraph(attributePaths={"cliente","itens","itens.produto"}) List<Pedido> findAll(); @Override @EntityGraph(attributePaths={"cliente","itens","itens.produto"}) Optional<Pedido> findById(Long id);}
