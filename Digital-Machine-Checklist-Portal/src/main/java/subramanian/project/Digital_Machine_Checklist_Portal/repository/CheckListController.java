package subramanian.project.Digital_Machine_Checklist_Portal.repository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListEntry;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListType;
import java.util.List;



@RestController
@RequestMapping("/api/checklists")
public class CheckListController {
    private final CheckListService service;

    public CheckListController(CheckListService service) { this.service = service; }



    @PostMapping("/add")
    public ResponseEntity<CheckListEntry> add(@RequestBody CheckListEntry entry){
        CheckListEntry saved = service.saveChecklist(entry);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/update")
    public ResponseEntity<CheckListEntry> update(@RequestBody CheckListEntry entry){
        return ResponseEntity.ok(service.saveChecklist(entry));
    }

    @GetMapping("/get")
    public ResponseEntity<List<CheckListEntry>> getAll(){ return ResponseEntity.ok(service.getAll()); }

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
}
