import { UserClientUpdateRequestDto } from "../in";
import { UserClientResponseDto } from "../out";

export interface UserClientsUpdateUseCase {
    excute(payload:UserClientUpdateRequestDto): Promise<UserClientResponseDto>;

}