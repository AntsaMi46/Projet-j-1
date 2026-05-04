package exemple.API_PROJET.service;

import exemple.API_PROJET.model.Admin;
import exemple.API_PROJET.repository.AdminRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {
    private final AdminRepository adminRepository;
   //ajouté
    private final EmailService emailService;
    public AdminService(AdminRepository adminRepository, EmailService emailService) {
        this.emailService=emailService;
        this.adminRepository = adminRepository;
    }

    public Admin loginAdmin(String email, String password) {
        Admin admin = adminRepository.findByEmail(email);
        if (admin != null && admin.getPassword().equals(password)) {
            return admin;
        }
        throw new RuntimeException("Email ou mot de passe incorrect");
    }

    public List<Admin> getAllAdmins() {

        return adminRepository.findAll();
    }

    public Admin createAdmin(Admin admin) {
        Admin saved = adminRepository.save(admin);
        emailService.sendEmail(saved.getEmail(), "Votre compte Admin E-Call", "Bonjour,\n\nVotre compte administrateur a été créé.\n\nEmail : " + saved.getEmail());
        return saved;
    }

    public Admin updateAdmin(Long id, Admin adminDetails) {
        Admin admin = adminRepository.findById(id).orElseThrow();
        admin.setEmail(adminDetails.getEmail());
        admin.setPassword(adminDetails.getPassword());
        Admin updated = adminRepository.save(admin);
        emailService.sendUpdateNotification(updated.getEmail(), updated.getEmail());
        return updated;
    }

    public void deleteAdmin(Long id) {
        Admin admin = adminRepository.findById(id).orElseThrow();
        emailService.sendEmail(admin.getEmail(), "Suppression de votre compte - E-Call", "Bonjour,\n\nVotre compte administrateur a été supprimé de la plateforme E-Call.\n\nCordialement,\nL'équipe E-Call");
        adminRepository.deleteById(id);
    }
}
