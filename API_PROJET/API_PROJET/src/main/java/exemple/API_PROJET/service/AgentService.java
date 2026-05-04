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
    private final EmailService emailService;

    public AgentService(AgentRepository agentRepository,
                        AdminRepository adminRepository,
                        EmailService emailService) {
        this.agentRepository = agentRepository;
        this.adminRepository = adminRepository;
        this.emailService=emailService;
    }

    public Object loginAgent(String email, String password) {
    //cherche dans la table agents
        Agent agent = agentRepository.findByEmail(email);
        if (agent != null && agent.getPassword().equals(password)) {
            return agent;
        }
    //L'admin peut aussi se connecter côté agent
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
        Agent updated = agentRepository.save(agent);
        emailService.sendUpdateNotification(updated.getEmail(), updated.getName()); // ← ajoute
        return updated;
    }

    public void deleteAgent(Long id) {

        Agent agent = agentRepository.findById(id).orElseThrow();
        emailService.sendEmail(agent.getEmail(), "Suppression de votre compte - E-Call", "Bonjour " + agent.getName() + ",\n\nVotre compte agent a été supprimé de la plateforme E-Call.\n\nCordialement,\nL'équipe E-Call");
        agentRepository.deleteById(id);
    }

    public List<Agent> getAllAgents() {
        return agentRepository.findAll();
    }

    public Agent createAgent(Agent agent) {
        Agent saved= agentRepository.save(agent);
        emailService.sendWelcomeAgent(saved.getEmail(), saved.getName(), saved.getPassword()); // ← ajoute
        return saved;
    }
}
