
package exemple.API_PROJET.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    // Email générique
    public void sendEmail(String to, String subject, String body) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("mioraantsa46@gmail.com");
        message.setTo(to);
        message.setSubject(subject);
        message.setText(body);
        mailSender.send(message);
    }

    // Email quand un client lance un appel → envoyé aux agents
    public void sendCallNotification(String agentEmail, String clientName, String clientEmail) {
        String subject = "Nouvel appel entrant - E-Call";
        String body = "Bonjour,\n\n"
                + "Un client souhaite être mis en relation avec un agent.\n\n"
                + "Informations du client :\n"
                + "- Nom : " + clientName + "\n"
                + "- Email : " + clientEmail + "\n"
                + "- Heure de l'appel : " + java.time.LocalDateTime.now() + "\n\n"
                + "Veuillez prendre en charge cet appel.\n\n"
                + "E-Call Support";
        sendEmail(agentEmail, subject, body);
    }

    // Email de bienvenue quand un agent est créé
    public void sendWelcomeAgent(String agentEmail, String agentName, String password) {
        String subject = "Bienvenue sur E-Call - Vos identifiants";
        String body = "Bonjour " + agentName + ",\n\n"
                + "Votre compte agent a été créé sur la plateforme E-Call.\n\n"
                + "Vos identifiants de connexion :\n"
                + "- Email : " + agentEmail + "\n"
                + "- Mot de passe : " + password + "\n\n"
                + "Connectez-vous sur : http://localhost:4200/agent\n\n"
                + "Cordialement,\nL'équipe E-Call";
        sendEmail(agentEmail, subject, body);
    }

    // Email de bienvenue quand un client s'inscrit
    public void sendWelcomeClient(String clientEmail, String clientName) {
        String subject = "Bienvenue sur E-Call";
        String body = "Bonjour " + clientName + ",\n\n"
                + "Votre compte client a été créé avec succès sur E-Call.\n\n"
                + "Vous pouvez dès maintenant vous connecter et lancer un appel.\n\n"
                + "Connectez-vous sur : http://localhost:4200\n\n"
                + "Cordialement,\nL'équipe E-Call";
        sendEmail(clientEmail, subject, body);
    }

    // Email quand un agent est modifié
    public void sendUpdateNotification(String email, String name) {
        String subject = "Modification de votre compte - E-Call";
        String body = "Bonjour " + name + ",\n\n"
                + "Les informations de votre compte E-Call ont été mises à jour.\n\n"
                + "Si vous n'êtes pas à l'origine de cette modification, "
                + "veuillez contacter l'administrateur.\n\n"
                + "Cordialement,\nL'équipe E-Call";
        sendEmail(email, subject, body);
    }
}