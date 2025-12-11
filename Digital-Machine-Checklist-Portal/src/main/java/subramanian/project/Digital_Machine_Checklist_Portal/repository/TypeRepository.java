package subramanian.project.Digital_Machine_Checklist_Portal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListType;

@Repository
public interface TypeRepository extends JpaRepository<CheckListType, Long> {

    // Optional: add useful query methods
    boolean existsByName(String name);
}
