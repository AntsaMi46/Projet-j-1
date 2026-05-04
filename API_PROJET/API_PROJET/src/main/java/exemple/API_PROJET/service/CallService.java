package exemple.API_PROJET.service;

import exemple.API_PROJET.model.Appel;
import exemple.API_PROJET.repository.CallRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CallService {
    private final CallRepository callRepository;

    public CallService(CallRepository callRepository) {
        this.callRepository = callRepository;
    }

    public List<Appel> getAllCalls() {
        return callRepository.findAll();
    }

    public Appel createCall(Appel appel) {
        return callRepository.save(appel);
    }

    public void deleteCall(Long id) {
        callRepository.deleteById(id);
    }

    public List<Appel> getCallsByAgent(Long agentId) {
        return callRepository.findByAgentId(agentId);
    }

    public List<Appel> getCallsByClient(Long clientId) {
        return callRepository.findByClientId(clientId);

    }
    public List<Appel> getAllAppels() {
        return callRepository.findAll();
    }
    public Appel updateStatus(Long id,String status){
        Appel appel =callRepository.findById(id).orElseThrow();
        appel.setStatus(status);
        return callRepository.save(appel);
    }
}