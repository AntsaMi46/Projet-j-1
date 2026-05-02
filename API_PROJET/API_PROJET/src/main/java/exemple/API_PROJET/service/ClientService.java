package exemple.API_PROJET.service;

import exemple.API_PROJET.model.Admin;
import exemple.API_PROJET.model.Appel;
import exemple.API_PROJET.model.Client;
import exemple.API_PROJET.repository.AdminRepository;
import exemple.API_PROJET.repository.CallRepository;
import exemple.API_PROJET.repository.ClientRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClientService {
    private final ClientRepository clientRepository;
    private final CallRepository callRepository;
    private final AdminRepository adminRepository;

    // AdminRepository ajouté dans le constructeur
    public ClientService(ClientRepository clientRepository,
                         CallRepository callRepository,
                         AdminRepository adminRepository) {
        this.clientRepository = clientRepository;
        this.callRepository = callRepository;
        this.adminRepository = adminRepository;
    }

    public Client registerClient(Client client) {
        if (clientRepository.findByEmail(client.getEmail()) != null) {
            throw new RuntimeException("Email déjà utilisé");
        }
        return clientRepository.save(client);
    }

    // Retourne Object car peut retourner Client ou Admin
    public Object loginClient(String email, String password) {
        // 1. Cherche dans la table clients
        Client client = clientRepository.findByEmail(email);
        if (client != null && client.getPassword().equals(password)) {
            return client;
        }
        // 2. L'admin peut aussi se connecter côté client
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
        return clientRepository.save(client);
    }

    public void deleteClient(Long id) {
        clientRepository.deleteById(id);
    }

    public Appel launchCall(Long clientId, String callerName) {
        Client client = clientRepository.findById(clientId).orElseThrow();
        Appel appel = new Appel();
        appel.setCallerName(callerName);
        appel.setClient(client);
        appel.setCallTime(java.time.LocalDateTime.now());
        appel.setStatus("EN_ATTENTE");
        return callRepository.save(appel);
    }
}
