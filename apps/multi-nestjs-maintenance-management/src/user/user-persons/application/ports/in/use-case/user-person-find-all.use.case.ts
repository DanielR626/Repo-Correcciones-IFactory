import { UserPersonResponseDto } from "../../out/dtos/user-person-response.dto";

export interface UserPersonFindAllUseCasePort {
  execute(): Promise<UserPersonResponseDto[]>;
}

export const USER_PERSON_FIND_ALL_USE_CASE_PORT = Symbol('UserPersonFindAllUseCasePort');
