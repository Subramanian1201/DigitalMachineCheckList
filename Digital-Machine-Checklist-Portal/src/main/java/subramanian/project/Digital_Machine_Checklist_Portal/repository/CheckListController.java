package subramanian.project.Digital_Machine_Checklist_Portal.repository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import subramanian.project.Digital_Machine_Checklist_Portal.dto.CheckListEntryDTO;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListEntry;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListTechnician;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListType;
import subramanian.project.Digital_Machine_Checklist_Portal.service.CheckListService;

import java.util.List;



@RestController
@RequestMapping("/api/checklists")
public class CheckListController {
    private static final Logger log = LogManager.getLogger(CheckListController.class);
    private final CheckListService service;

    public CheckListController(CheckListService service) { this.service = service; }



    @PostMapping("/add")
    public ResponseEntity<CheckListEntry> add(@RequestBody CheckListEntryDTO dto) {
        log.info("Adding :" +dto);
        CheckListEntry savedEntry = service.saveChecklistFromDTO(dto);
        return ResponseEntity.ok(savedEntry);
    }

    @PostMapping ("/update/{id}")
    public ResponseEntity<CheckListEntry> updateChecklist(
            @PathVariable Long id,
            @RequestBody CheckListEntryDTO dto) {

        CheckListEntry updated = service.updateChecklistFromDTO(id, dto);
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/get")
    public ResponseEntity<List<CheckListEntryDTO>> getAllDTO() {
        return ResponseEntity.ok(service.getAllDTO());
    }



    @GetMapping("/get/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id){
        return service.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        service.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/types")
    public ResponseEntity<List<CheckListType>> listTypes(){ return ResponseEntity.ok(service.listTypes()); }

    @GetMapping("/technicians")
    public ResponseEntity<List<CheckListTechnician>> getTechs() { return ResponseEntity.ok(service.listTechnicians()); }

}
