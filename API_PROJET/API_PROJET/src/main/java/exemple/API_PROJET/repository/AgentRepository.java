package exemple.API_PROJET.repository;

import exemple.API_PROJET.model.Admin;
import exemple.API_PROJET.model.Agent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AgentRepository extends JpaRepository<Agent, Long> {
    Agent findByEmail(String email);
}
