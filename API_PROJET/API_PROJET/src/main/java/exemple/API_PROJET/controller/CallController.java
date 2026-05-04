package exemple.API_PROJET.controller;

import exemple.API_PROJET.model.Appel;
import exemple.API_PROJET.service.CallService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/calls")
public class CallController {
    private final CallService callService;

    public CallController(CallService callService) {
        this.callService = callService;
    }

    @PostMapping
    public Appel createCall(@RequestBody Appel appel) {
        return callService.createCall(appel);
    }

    @DeleteMapping("/{id}")
    public void deleteCall(@PathVariable Long id) {
        callService.deleteCall(id);
    }

    @GetMapping("/agent/{agentId}")
    public List<Appel> getCallsByAgent(@PathVariable Long agentId) {
        return callService.getCallsByAgent(agentId);
    }

    @GetMapping("/client/{clientId}")
    public List<Appel> getCallsByClient(@PathVariable Long clientId) {
        return callService.getCallsByClient(clientId);}

    @GetMapping
    public List<Appel> getAllAppels() {
        return callService.getAllAppels();}
    @PutMapping("/{id}/status")
    public Appel updateStatus(@PathVariable Long id,@RequestParam String status){
        return callService.updateStatus(id,status);
    }
}
