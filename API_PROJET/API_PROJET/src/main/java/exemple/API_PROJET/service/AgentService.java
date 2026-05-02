package exemple.API_PROJET.service;

import exemple.API_PROJET.model.Admin;
import exemple.API_PROJET.model.Agent;
import exemple.API_PROJET.repository.AdminRepository;
import exemple.API_PROJET.repository.AgentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AgentService {
    private final AgentRepository agentRepository;
    private final AdminRepository adminRepository;

    // AdminRepository ajouté dans le constructeur
    public AgentService(AgentRepository agentRepository,
                        AdminRepository adminRepository) {
        this.agentRepository = agentRepository;
        this.adminRepository = adminRepository;
    }

    // Retourne Object car peut retourner Agent ou Admin
    public Object loginAgent(String email, String password) {
        // 1. Cherche dans la table agents
        Agent agent = agentRepository.findByEmail(email);
        if (agent != null && agent.getPassword().equals(password)) {
            return agent;
        }
        // 2. L'admin peut aussi se connecter côté agent
        Admin admin = adminRepository.findByEmail(email);
        if (admin != null && admin.getPassword().equals(password)) {
            return admin;
        }
        throw new RuntimeException("Email ou mot de passe incorrect");
    }

    public Agent getAgentById(Long id) {
        return agentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Agent introuvable"));
    }

    public Agent updateAgent(Long id, Agent agentDetails) {
        Agent agent = agentRepository.findById(id).orElseThrow();
        agent.setName(agentDetails.getName());
        agent.setEmail(agentDetails.getEmail());
        agent.setPassword(agentDetails.getPassword());
        return agentRepository.save(agent);
    }

    public void deleteAgent(Long id) {
        agentRepository.deleteById(id);
    }

    public List<Agent> getAllAgents() {
        return agentRepository.findAll();
    }

    public Agent createAgent(Agent agent) {
        return agentRepository.save(agent);
    }
}
