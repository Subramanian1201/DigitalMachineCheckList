package subramanian.project.Digital_Machine_Checklist_Portal.repository;
import org.springframework.transaction.annotation.Transactional;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CheckListService {
    private final CheckListRepository checklistRepo;
    private final TypeRepository typeRepo;
    public CheckListService(CheckListRepository checklistRepo, TypeRepository typeRepo){
        this.checklistRepo = checklistRepo; this.typeRepo = typeRepo;
    }

    @Transactional
    public CheckListEntry saveChecklist(CheckListEntry entry){
        if(entry.getItems()!=null){
            entry.getItems().forEach(i -> i.setChecklistEntry(entry));
        }
        return checklistRepo.save(entry);
    }
    public List<CheckListEntry> getAll(){ return checklistRepo.findAll(); }
    public Optional<CheckListEntry> getById(Long id){ return checklistRepo.findById(id); }
    public void deleteById(Long id){ checklistRepo.deleteById(id); }
    public List<CheckListType> listTypes(){ return typeRepo.findAll(); }
}
