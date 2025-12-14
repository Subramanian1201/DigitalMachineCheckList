package subramanian.project.Digital_Machine_Checklist_Portal.entity;

import com.fasterxml.jackson.annotation.*;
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

@JsonIdentityInfo(
        generator = ObjectIdGenerators.PropertyGenerator.class,
        property = "id"
)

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
        @JsonFormat(pattern = "yyyy-MM-dd")
        private LocalDate productionDate;
        @JsonFormat(pattern = "HH:mm:ss")
        private LocalTime productionTime;
        private String machineNo;
        private String mouldNo;
        private String partName;
        private String partNumber;
        private String status;

        @ManyToOne
        @JoinColumn(name = "technician_id")
        private CheckListTechnician technicianName;

        @OneToMany(mappedBy="checklistEntry", cascade=CascadeType.ALL, orphanRemoval=true)
        private List<CheckListItem> items;
}
