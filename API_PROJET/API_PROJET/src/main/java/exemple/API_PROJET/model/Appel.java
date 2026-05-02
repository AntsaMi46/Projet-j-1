package exemple.API_PROJET.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class Appel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String callerName;
    private LocalDateTime callTime;
    private String status;

    @ManyToOne
    @JoinColumn(name="client_id")
    private Client client;

    @ManyToOne
    @JoinColumn(name="agent_id")
    private Agent agent;

    public Appel(Long id, String callerName, LocalDateTime callTime, String status, Client client, Agent agent) {
        this.id = id;
        this.callerName = callerName;
        this.callTime = callTime;
        this.status = status;
        this.client = client;
        this.agent = agent;
    }

    public Appel() {

    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCallerName() {
        return callerName;
    }

    public void setCallerName(String callerName) {
        this.callerName = callerName;
    }

    public LocalDateTime getCallTime() {
        return callTime;
    }

    public void setCallTime(LocalDateTime callTime) {
        this.callTime = callTime;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Client getClient() {
        return client;
    }

    public void setClient(Client client) {
        this.client = client;
    }

    public Agent getAgent() {
        return agent;
    }

    public void setAgent(Agent agent) {
        this.agent = agent;
    }
}
