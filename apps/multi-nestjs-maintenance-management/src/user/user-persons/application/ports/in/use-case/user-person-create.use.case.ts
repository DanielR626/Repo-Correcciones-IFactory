import { UserPersonResponseDto } from "../../out/dtos/user-person-response.dto";
import { CreateUserPersonRequestDto } from "../dtos/user-person-create.requests.dto";

export interface UserPersonsCreateUseCasePort {
  execute(payload: CreateUserPersonRequestDto): Promise<UserPersonResponseDto>;
}

export const USER_PERSONS_CREATE_USE_CASE_PORT = Symbol('UserPersonsCreateUseCasePort');
