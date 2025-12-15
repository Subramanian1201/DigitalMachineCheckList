package subramanian.project.Digital_Machine_Checklist_Portal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
