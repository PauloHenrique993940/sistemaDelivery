package br.com.delivery.repository;
import br.com.delivery.entity.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ClienteRepository extends JpaRepository<Cliente,Long>{boolean existsByEmailIgnoreCase(String email);}
