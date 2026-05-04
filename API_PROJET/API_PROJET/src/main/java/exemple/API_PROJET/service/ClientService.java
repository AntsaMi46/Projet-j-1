package exemple.API_PROJET.service;

import exemple.API_PROJET.model.Admin;
import exemple.API_PROJET.model.Agent;
import exemple.API_PROJET.model.Appel;
import exemple.API_PROJET.model.Client;
import exemple.API_PROJET.repository.AdminRepository;
import exemple.API_PROJET.repository.AgentRepository;
import exemple.API_PROJET.repository.CallRepository;
import exemple.API_PROJET.repository.ClientRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClientService {
    private final ClientRepository clientRepository;
    private final CallRepository callRepository;
    private final AdminRepository adminRepository;
    private final EmailService emailService;
    private final AgentRepository agentRepository;
    public ClientService(ClientRepository clientRepository,
                         CallRepository callRepository,
                         AdminRepository adminRepository,
                         EmailService emailService,
                         AgentRepository agentRepository) {
        this.clientRepository = clientRepository;
        this.callRepository = callRepository;
        this.adminRepository = adminRepository;
        this.emailService = emailService;
        this.agentRepository = agentRepository;
    }

    public Client registerClient(Client client) {
        if (clientRepository.findByEmail(client.getEmail()) != null) {
            throw new RuntimeException("Email déjà utilisé");
        }
        Client saved= clientRepository.save(client);
        emailService.sendWelcomeClient(saved.getEmail(), saved.getName());
        return saved;
    }

    // Retourne Object car peut retourner Client ou Admin
    public Object loginClient(String email, String password) {
    //Cherche dans la table clients
        Client client = clientRepository.findByEmail(email);
        if (client != null && client.getPassword().equals(password)) {
            return client;
        }
    //L'admin peut aussi se connecter côté client
        Admin admin = adminRepository.findByEmail(email);
        if (admin != null && admin.getPassword().equals(password)) {
            return admin;
        }
        throw new RuntimeException("Email ou mot de passe incorrect");
    }

    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    public Client getClientById(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client introuvable"));
    }

    public Client updateClient(Long id, Client clientDetails) {
        Client client = clientRepository.findById(id).orElseThrow();
        client.setName(clientDetails.getName());
        client.setEmail(clientDetails.getEmail());
        client.setPassword(clientDetails.getPassword());
        Client updated = clientRepository.save(client);
        emailService.sendUpdateNotification(updated.getEmail(), updated.getName());
        return updated;
    }

    public void deleteClient(Long id) {

        Client client = clientRepository.findById(id).orElseThrow();
        emailService.sendEmail(client.getEmail(), "Suppression de votre compte - E-Call", "Bonjour " + client.getName() + ",\n\nVotre compte client a été supprimé de la plateforme E-Call.\n\nCordialement,\nL'équipe E-Call");
        clientRepository.deleteById(id);
    }

    public Appel launchCall(Long clientId, String callerName) {
        Client client = clientRepository.findById(clientId).orElseThrow();
        Appel appel = new Appel();
        appel.setCallerName(callerName);
        appel.setClient(client);
        appel.setCallTime(java.time.LocalDateTime.now());
        appel.setStatus("en cours...");
        List<Agent> agents = agentRepository.findAll();
        for (Agent agent: agents){
            emailService.sendCallNotification(
                    agent.getEmail(),
                    client.getEmail(),
                    client.getEmail()
            );
        }
        return callRepository.save(appel);
    }
}
