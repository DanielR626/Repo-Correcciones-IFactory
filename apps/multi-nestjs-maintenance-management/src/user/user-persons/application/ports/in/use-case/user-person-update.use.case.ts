import { UserPersonResponseDto } from "../../out/dtos/user-person-response.dto";
import { UpdateUserPersonRequestDto } from "../dtos/user-person-update.requests.dto";

export interface UserPersonsUpdateUseCasePort {
  execute(id: string, payload: UpdateUserPersonRequestDto): Promise<UserPersonResponseDto>;
}

export const USER_PERSONS_UPDATE_USE_CASE_PORT = Symbol('UserPersonsUpdateUseCasePort');
