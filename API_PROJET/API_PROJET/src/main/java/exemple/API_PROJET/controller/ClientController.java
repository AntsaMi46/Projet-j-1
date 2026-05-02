package exemple.API_PROJET.controller;

import exemple.API_PROJET.model.Appel;
import exemple.API_PROJET.model.Client;
import exemple.API_PROJET.service.ClientService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clients")
public class ClientController {
    private final ClientService clientService;

    public ClientController(ClientService clientService) {
        this.clientService = clientService;
    }

    @PostMapping("/register")
    public Client register(@RequestBody Client client) {
        return clientService.registerClient(client);
    }

    // Retourne Object (peut être Client ou Admin)
    @PostMapping("/login")
    public Object login(@RequestBody Client client) {
        return clientService.loginClient(client.getEmail(), client.getPassword());
    }

    @GetMapping
    public List<Client> getAllClients() {
        return clientService.getAllClients();
    }

    @GetMapping("/{id}")
    public Client getClientById(@PathVariable Long id) {
        return clientService.getClientById(id);
    }

    @PutMapping("/{id}")
    public Client updateClient(@PathVariable Long id, @RequestBody Client client) {
        return clientService.updateClient(id, client);
    }

    @DeleteMapping("/{id}")
    public void deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
    }

    @PostMapping("/{id}/calls")
    public Appel launchCall(@PathVariable Long id, @RequestParam String callerName) {
        return clientService.launchCall(id, callerName);
    }
}
