package subramanian.project.Digital_Machine_Checklist_Portal.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.User;
import subramanian.project.Digital_Machine_Checklist_Portal.repository.UserRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initUsers(UserRepository userRepo,
                                PasswordEncoder passwordEncoder) {
        return args -> {

            String defaultUsername = "tduser";

            if (userRepo.findByUsername(defaultUsername).isEmpty()) {

                User user = new User();
                user.setUsername(defaultUsername);
                user.setPassword(passwordEncoder.encode("tdpass123"));

                userRepo.save(user);
            }
        };
    }
}
