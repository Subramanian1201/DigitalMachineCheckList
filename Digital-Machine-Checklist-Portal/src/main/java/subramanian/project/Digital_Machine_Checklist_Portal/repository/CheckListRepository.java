package subramanian.project.Digital_Machine_Checklist_Portal.repository;

import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListEntry;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import org.springframework.stereotype.Repository;
import subramanian.project.Digital_Machine_Checklist_Portal.entity.CheckListTechnician;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface CheckListRepository extends JpaRepository<CheckListEntry, Long> {

    // -------------------------
    // Simple finders
    // -------------------------
    List<CheckListEntry> findByStatus(String status);

    List<CheckListEntry> findByWorkOrderContainingIgnoreCase(String workOrderPart);

    List<CheckListEntry> findByMachineNoContainingIgnoreCase(String machineNoPart);

    List<CheckListEntry> findByPartNumberContainingIgnoreCase(String partNumberPart);

    List<CheckListEntry> findByProductionDateBetween(LocalDate from, LocalDate to);

    // -------------------------
    // Pageable / search combos
    // -------------------------
    Page<CheckListEntry> findByMachineNoContainingIgnoreCase(String machineNo, Pageable pageable);

    Page<CheckListEntry> findByMachineNoContainingIgnoreCaseAndStatus(String machineNo, String status, Pageable pageable);

    Page<CheckListEntry> findByStatus(String status, Pageable pageable);

    Page<CheckListEntry> findByProductionDateBetween(LocalDate from, LocalDate to, Pageable pageable);

    // -------------------------
    // Explicit queries with EntityGraph to avoid parsing issues
    // -------------------------

    /**
     * Return a page of CheckListEntry with checklistType eagerly fetched.
     * Using explicit @Query prevents Spring from trying to parse the method name.
     */
    @EntityGraph(attributePaths = {"checklistType"})
    @Query("select c from CheckListEntry c")
    Page<CheckListEntry> findAllWithChecklistType(Pageable pageable);

    /**
     * Fetch a CheckListEntry with its checklistType and items eagerly for detail view.
     */
    @EntityGraph(attributePaths = {"checklistType", "items"})
    @Query("select c from CheckListEntry c where c.id = :id")
    Optional<CheckListEntry> findWithItemsById(@Param("id") Long id);

    /**
     * Fetch all entries with checklistType and items eagerly (use careful with large datasets).
     */
    @EntityGraph(attributePaths = {"checklistType", "items"})
    @Query("select c from CheckListEntry c")
    List<CheckListEntry> findAllWithChecklistTypeAndItems();

    // -------------------------
    // Convenience / existence checks
    // -------------------------
    boolean existsByWorkOrderAndMachineNo(String workOrder, String machineNo);
}
