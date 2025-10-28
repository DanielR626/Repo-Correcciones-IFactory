import { UserPersonResponseDto } from "../../out/dtos/user-person-response.dto";

export interface UserPersonFindUseCasePort {
  execute(id: string): Promise<UserPersonResponseDto>;
}

export const USER_PERSON_FIND_USE_CASE_PORT = Symbol('UserPersonFindUseCasePort');
