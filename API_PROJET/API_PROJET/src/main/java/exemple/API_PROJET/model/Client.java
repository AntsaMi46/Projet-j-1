package exemple.API_PROJET.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
public class Client {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private  Long id;
    private String name;
    private String email;
    private String password;

    @OneToMany(mappedBy = "client")
    private java.util.List<Appel> appels;
    public Client(){}

    public Client(Long id, String name, String email, String password, List<Appel> appels) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.appels = appels;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Appel> getCalls() {
        return appels;
    }

    public void setCalls(List<Appel> appels) {
        this.appels = appels;
    }
}
