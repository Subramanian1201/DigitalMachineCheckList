package subramanian.project.Digital_Machine_Checklist_Portal.dto;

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

public class CheckListEntryDTO {
    private Long id;
    private Long checklistTypeId;
    private  String checklistTypeName;
    private String workOrder;
    private Integer shift;
    private LocalDate productionDate;
    private LocalTime productionTime;
    private String machineNo;
    private String mouldNo;
    private String partName;
    private String partNumber;
    private String status;
    private Long technicianId;
    private String technicianName;
    private List<CheckListItemDTO> items;
}
