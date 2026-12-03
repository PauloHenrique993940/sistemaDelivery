package br.com.delivery.repository;
import br.com.delivery.entity.Produto;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.Optional;
public interface ProdutoRepository extends JpaRepository<Produto,Long>{
 @Lock(LockModeType.PESSIMISTIC_WRITE) @Query("select p from Produto p where p.id=:id") Optional<Produto> buscarParaAtualizacao(@Param("id") Long id);
}
