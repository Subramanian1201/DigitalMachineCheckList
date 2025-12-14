package subramanian.project.Digital_Machine_Checklist_Portal.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class CheckListItemDTO {
    private Long id;
    private String area;
    private Integer itemNumber;
    private String description;
    private Long technicianId;
    private String technicianName;
    private String reviewedBy;
    private String remarks;
}
