package exemple.API_PROJET.repository;

import exemple.API_PROJET.model.Appel;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CallRepository extends JpaRepository<Appel,Long>{
    java.util.List<Appel> findByAgentId(Long agentId);
    java.util.List<Appel> findByClientId(Long clientId);
}
