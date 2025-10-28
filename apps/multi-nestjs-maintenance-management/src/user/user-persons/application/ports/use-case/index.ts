export * from './user-person-create.use.case';
export * from './user-person-update.use.case';

export const USER_PERSON_SERVICE_PORT = Symbol('UserPersonServicePort');
export const CREATE_USER_PERSON_USE_CASE_PORT = Symbol('CreateUserPersonUseCase');
export const UPDATE_USER_PERSON_USE_CASE_PORT = Symbol('UpdateUserPersonUseCase');