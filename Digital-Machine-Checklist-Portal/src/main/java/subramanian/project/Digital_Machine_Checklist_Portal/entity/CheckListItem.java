package subramanian.project.Digital_Machine_Checklist_Portal.entity;

import com.fasterxml.jackson.annotation.JsonIdentityInfo;
import com.fasterxml.jackson.annotation.ObjectIdGenerators;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

@JsonIdentityInfo(
        generator = ObjectIdGenerators.PropertyGenerator.class,
        property = "id"
)

@Entity
@Table(name="checklist_items")
public class CheckListItem {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="checklist_id")
    private CheckListEntry checklistEntry;

    private String area;
    private Integer itemNumber;
    private String description;

    @ManyToOne
    @JoinColumn(name="technician_id")
    private CheckListTechnician technicianName;

    private String reviewedBy;
    private String remarks;
}
