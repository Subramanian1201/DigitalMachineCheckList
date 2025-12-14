package subramanian.project.Digital_Machine_Checklist_Portal.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import subramanian.project.Digital_Machine_Checklist_Portal.dto.CheckListEntryDTO;
import subramanian.project.Digital_Machine_Checklist_Portal.dto.CheckListItemDTO;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListEntry;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListItem;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListType;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListTechnician;
import subramanian.project.Digital_Machine_Checklist_Portal.repository.CheckListRepository;
import subramanian.project.Digital_Machine_Checklist_Portal.repository.TypeRepository;
import subramanian.project.Digital_Machine_Checklist_Portal.repository.TechnicianRepository;

import jakarta.annotation.PostConstruct;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CheckListService {

    private static final Logger log = LogManager.getLogger(CheckListService.class);
    private final CheckListRepository checklistRepo;
    private final TypeRepository typeRepo;
    private final TechnicianRepository technicianRepo;

    public CheckListService(CheckListRepository checklistRepo,
                            TypeRepository typeRepo,
                            TechnicianRepository technicianRepo) {
        this.checklistRepo = checklistRepo;
        this.typeRepo = typeRepo;
        this.technicianRepo = technicianRepo;
    }

    // optional debug to confirm wiring at startup
    @PostConstruct
    public void verifyWiring() {
        System.out.println(">>> CheckListService wiring: checklistRepo=" + (checklistRepo != null)
                + " typeRepo=" + (typeRepo != null) + " technicianRepo=" + (technicianRepo != null));
    }

    public List<CheckListTechnician> listTechnicians() {
        return technicianRepo.findAll();
    }

    public List<CheckListType> listTypes() {
        return typeRepo.findAll();
    }

    @Transactional
    public CheckListEntry saveChecklistFromDTO(CheckListEntryDTO dto) {

        CheckListEntry entry = new CheckListEntry();

        entry.setWorkOrder(dto.getWorkOrder());
        entry.setShift(dto.getShift());
        entry.setProductionDate(dto.getProductionDate());
        entry.setProductionTime(dto.getProductionTime());
        entry.setMachineNo(dto.getMachineNo());
        entry.setMouldNo(dto.getMouldNo());
        entry.setPartName(dto.getPartName());
        entry.setPartNumber(dto.getPartNumber());
        entry.setStatus(dto.getStatus());
     //   dto.setTechnicianId(dto.getTechnicianId() != null ? entry.getTechnicianName().getId() : null);



        // Fetch ChecklistType by ID
        if (dto.getChecklistTypeId() != null) {
            CheckListType type = typeRepo.findById(dto.getChecklistTypeId()).orElse(null);
            entry.setChecklistType(type);
        }

        // Map CheckListItemDTO -> CheckListItem
        List<CheckListItem> items = dto.getItems() != null
                ? dto.getItems().stream().map(itemDto -> {
            CheckListItem item = new CheckListItem();
            item.setArea(itemDto.getArea());
            item.setItemNumber(itemDto.getItemNumber());
            item.setDescription(itemDto.getDescription());
            item.setReviewedBy(itemDto.getReviewedBy());
            item.setRemarks(itemDto.getRemarks());

            // Map technicianId to technician entity
            if (itemDto.getTechnicianId() != null) {
                CheckListTechnician tech = technicianRepo.findById(itemDto.getTechnicianId()).orElse(null);
                item.setTechnicianName(tech);  // Make sure this matches the field in CheckListItem
            }

            // Link back to parent checklist entry
            item.setChecklistEntry(entry);
            return item;
        }).collect(Collectors.toList())
                : List.of();

        entry.setItems(items);

        return checklistRepo.save(entry);
    }

    public List<CheckListEntryDTO> getAllDTO() {

        return checklistRepo.findAll().stream().map(entry -> {

            CheckListEntryDTO dto = new CheckListEntryDTO();

            dto.setId(entry.getId());
            dto.setWorkOrder(entry.getWorkOrder());
            dto.setShift(entry.getShift());
            dto.setProductionDate(entry.getProductionDate());
            dto.setProductionTime(entry.getProductionTime());
            dto.setMachineNo(entry.getMachineNo());
            dto.setMouldNo(entry.getMouldNo());
            dto.setPartName(entry.getPartName());
            dto.setPartNumber(entry.getPartNumber());
            dto.setStatus(entry.getStatus());
            log.info("Entry Get Check List Type",entry.getChecklistType());
            if (entry.getChecklistType() != null) {
                dto.setChecklistTypeId(entry.getChecklistType().getId());
                dto.setChecklistTypeName(entry.getChecklistType().getName());
            }

            if (dto.getTechnicianId() != null) {
                CheckListTechnician tech = technicianRepo
                        .findById(dto.getTechnicianId())
                        .orElseThrow(() -> new RuntimeException("Technician not found"));

                entry.setTechnicianName(tech);
            }

            dto.setItems(
                    entry.getItems().stream().map(item -> {
                        CheckListItemDTO itemDto = new CheckListItemDTO();
                        itemDto.setArea(item.getArea());
                        itemDto.setItemNumber(item.getItemNumber());
                        itemDto.setDescription(item.getDescription());
                        itemDto.setReviewedBy(item.getReviewedBy());
                        itemDto.setRemarks(item.getRemarks());

                        if (item.getTechnicianName() != null) {
                                itemDto.setTechnicianId(item.getTechnicianName().getId());
                            itemDto.setTechnicianName(item.getTechnicianName().getTechnicianName());
                        }
                        return itemDto;
                    }).collect(Collectors.toList())
            );

            return dto;
        }).collect(Collectors.toList());
    }

    @Transactional
    public CheckListEntry updateChecklistFromDTO(Long id, CheckListEntryDTO dto) {

        CheckListEntry entry = checklistRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Checklist not found"));

        entry.setWorkOrder(dto.getWorkOrder());
        entry.setShift(dto.getShift());
        entry.setProductionDate(dto.getProductionDate());
        entry.setProductionTime(dto.getProductionTime());
        entry.setMachineNo(dto.getMachineNo());
        entry.setMouldNo(dto.getMouldNo());
        entry.setPartName(dto.getPartName());
        entry.setPartNumber(dto.getPartNumber());
        entry.setStatus(dto.getStatus());

        if (dto.getChecklistTypeId() != null) {
            CheckListType type = typeRepo.findById(dto.getChecklistTypeId()).orElse(null);
            entry.setChecklistType(type);
        }

        Map<Long, CheckListItem> existingItems = entry.getItems().stream()
                .filter(i -> i.getId() != null)
                .collect(Collectors.toMap(CheckListItem::getId, i -> i));

        List<CheckListItem> updatedItems = new ArrayList<>();

        if (dto.getItems() != null) {
            for (CheckListItemDTO itemDto : dto.getItems()) {

                CheckListItem item;

                if (itemDto.getId() != null && existingItems.containsKey(itemDto.getId())) {
                    item = existingItems.get(itemDto.getId());
                }
                else {
                    item = new CheckListItem();
                    item.setChecklistEntry(entry);
                }

                item.setArea(itemDto.getArea());
                item.setItemNumber(itemDto.getItemNumber());
                item.setDescription(itemDto.getDescription());
                item.setReviewedBy(itemDto.getReviewedBy());
                item.setRemarks(itemDto.getRemarks());

                if (itemDto.getTechnicianId() != null) {
                    CheckListTechnician tech =
                            technicianRepo.findById(itemDto.getTechnicianId()).orElse(null);
                    item.setTechnicianName(tech);
                } else {
                    item.setTechnicianName(null);
                }

                updatedItems.add(item);
            }
        }

        entry.getItems().clear();
        entry.getItems().addAll(updatedItems);

        return checklistRepo.save(entry);
    }



    public List<CheckListEntry> getAll() {
        return checklistRepo.findAll();
    }

//    public String technicianName(int technicianId) {
//        Optional<CheckListTechnician> techOpt = technicianRepo.findById(Long.parseLong(technicianId));
//        return techOpt.map(CheckListTechnician::gettechnicianName).orElse("Unknown Technician");
//    }

    public Optional<CheckListEntry> getById(Long id) {
        return checklistRepo.findById(id);
    }

    public void deleteById(Long id) {
        checklistRepo.deleteById(id);
    }
}
