package subramanian.project.Digital_Machine_Checklist_Portal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

@Entity
@Table(name="checklist_entries")
public class CheckListEntry {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @ManyToOne
        @JoinColumn(name = "type_id")
        private CheckListType checklistType;

        private String workOrder;
        private Integer shift;
        private LocalDate productionDate;
        private LocalTime productionTime;
        private String machineNo;
        private String mouldNo;
        private String partName;
        private String partNumber;
        private String status; // DRAFT / VERIFIED
        private String checkedBy;
        private String reviewedBy;

        @OneToMany(mappedBy = "checklistEntry", cascade = CascadeType.ALL, orphanRemoval = true)
        private List<CheckListItem> items;
}
