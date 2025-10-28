import { UserClientCreateRequestDto } from '../../in/dtos/user-client-create.request.dto';
import { UserClientUpdateRequestDto } from '../../in/dtos/user-client-update.request.dto';
import { UserClientResponseDto } from '../dtos/user-client.response.dto';

export interface UserClientServicePort {
	create(payload: UserClientCreateRequestDto): Promise<UserClientResponseDto>;
	find(id: string): Promise<UserClientResponseDto>;
	delete(id: string): Promise<UserClientResponseDto>;
	update(id: string, payload: UserClientUpdateRequestDto): Promise<UserClientResponseDto>;
}
