package subramanian.project.Digital_Machine_Checklist_Portal.entity;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

@Entity
@Table(name="checklist_items")
public class CheckListItem {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name="checklist_id")
    private CheckListEntry checklistEntry;

    private String area;
    private Integer itemNumber;
    private String description;
    private String technicianStatus;
    private String qcStatus;
    private String remarks;
}
