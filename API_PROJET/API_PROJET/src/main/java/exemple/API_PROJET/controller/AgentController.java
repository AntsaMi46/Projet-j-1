package exemple.API_PROJET.controller;

import exemple.API_PROJET.model.Agent;
import exemple.API_PROJET.service.AgentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agents")
public class AgentController {
    private final AgentService agentService;

    public AgentController(AgentService agentService) {
        this.agentService = agentService;
    }

    // Retourne Object (peut être Agent ou Admin)
    @PostMapping("/login")
    public Object login(@RequestBody Agent agent) {
        return agentService.loginAgent(agent.getEmail(), agent.getPassword());
    }

    @GetMapping("/{id}")
    public Agent getAgent(@PathVariable Long id) {
        return agentService.getAgentById(id);
    }

    @PutMapping("/{id}")
    public Agent updateAgent(@PathVariable Long id, @RequestBody Agent agent) {
        return agentService.updateAgent(id, agent);
    }

    @DeleteMapping("/{id}")
    public void deleteAgent(@PathVariable Long id) {
        agentService.deleteAgent(id);
    }

    @GetMapping
    public List<Agent> getAllAgents() {
        return agentService.getAllAgents();
    }

    @PostMapping("/save")
    public Agent createAgent(@RequestBody Agent agent) {
        return agentService.createAgent(agent);
    }
}
