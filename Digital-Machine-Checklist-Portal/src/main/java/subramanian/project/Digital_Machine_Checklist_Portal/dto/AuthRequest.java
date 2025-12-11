package subramanian.project.Digital_Machine_Checklist_Portal.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class AuthRequest {
    private String username;
    private String password;
}

