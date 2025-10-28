import { MaintenanceOrderCreateRequestDto } from "../../in";
import { MaintenanceOrderResponseDto } from "../dtos";



export interface MaintenanceOrderServicePort {
    create(payload: MaintenanceOrderCreateRequestDto): Promise<MaintenanceOrderResponseDto>;
    find(id: string): Promise<MaintenanceOrderResponseDto>;
    update(id: string, payload: Partial<MaintenanceOrderCreateRequestDto>): Promise<MaintenanceOrderResponseDto>;
    delete(id: string): Promise<void>;  
}