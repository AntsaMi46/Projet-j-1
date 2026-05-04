package exemple.API_PROJET.controller;

import exemple.API_PROJET.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/email")
public class EmailController {

    @Autowired
    private EmailService emailService;

    // POST /api/email/contact
    // Body : { "clientName": "...", "clientEmail": "...", "message": "..." }
    @PostMapping("/contact")
    @ResponseBody
    public String sendContactEmail(@RequestBody Map<String, String> body) {
        String clientName = body.get("clientName");
        String clientEmail = body.get("clientEmail");
        String message = body.get("message");

        String subject = "Message de " + clientName + " - E-Call";
        String emailBody = "Nom : " + clientName + "\n"
                + "Email : " + clientEmail + "\n\n"
                + "Message :\n" + message;

        emailService.sendEmail("mioraantsa46@gmail.com", subject, emailBody);
        return "{\"message\": \"Email envoyé avec succès\"}";
    }
}
