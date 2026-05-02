package exemple.API_PROJET.controller;

import exemple.API_PROJET.model.Admin;
import exemple.API_PROJET.model.Agent;
import exemple.API_PROJET.model.Client;
import exemple.API_PROJET.service.AdminService;
import exemple.API_PROJET.service.AgentService;
import exemple.API_PROJET.service.ClientService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admins")
public class AdminController {
    private final AdminService adminService;
    private final AgentService agentService;
    private final ClientService clientService;

    public AdminController(AdminService adminService, AgentService agentService, ClientService clientService) {
        this.adminService = adminService;
        this.agentService = agentService;
        this.clientService = clientService;
    }

    // 🔑 Login Admin
    @PostMapping("/login")
    public Admin login(@RequestBody Admin admin) {
        return adminService.loginAdmin(admin.getEmail(), admin.getPassword());
    }

    // 📋 CRUD Admin
    @GetMapping
    public List<Admin> getAllAdmins() {
        return adminService.getAllAdmins();
    }

    @PostMapping
    public Admin createAdmin(@RequestBody Admin admin) {
        return adminService.createAdmin(admin);
    }

    @PutMapping("/{id}")
    public Admin updateAdmin(@PathVariable Long id, @RequestBody Admin admin) {
        return adminService.updateAdmin(id, admin);
    }

    @DeleteMapping("/{id}")
    public void deleteAdmin(@PathVariable Long id) {
        adminService.deleteAdmin(id);
    }

    // 📋 Gestion des Agents
    @GetMapping("/agents")
    public List<Agent> getAllAgents() {
        return agentService.getAllAgents();
    }

    @PostMapping("/agents")
    public Agent createAgent(@RequestBody Agent agent) {
        return agentService.createAgent(agent);
    }

    @PutMapping("/agents/{id}")
    public Agent updateAgent(@PathVariable Long id, @RequestBody Agent agent) {
        return agentService.updateAgent(id, agent);
    }

    @DeleteMapping("/agents/{id}")
    public void deleteAgent(@PathVariable Long id) {
        agentService.deleteAgent(id);
    }

    // 📋 Gestion des Clients
    @GetMapping("/clients")
    public List<Client> getAllClients() {
        return clientService.getAllClients();
    }

    @PutMapping("/clients/{id}")
    public Client updateClient(@PathVariable Long id, @RequestBody Client client) {
        return clientService.updateClient(id, client);
    }

    @DeleteMapping("/clients/{id}")
    public void deleteClient(@PathVariable Long id) {
        clientService.deleteClient(id);
    }
}
