package subramanian.project.Digital_Machine_Checklist_Portal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListTechnician;

@Repository
public interface TechnicianRepository extends JpaRepository<CheckListTechnician, Long> {}

