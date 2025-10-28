
import {
	UserPersonIdVo,
	UserPersonNameVo,
	UserPersonDocumentNumberVo,
	UserPersonDocumentTypeVo,
	UserPersonPhoneVo,
	UserPersonAddressVo,
	UserPersonEmailVo,
	UserPersonTypeVo,
	UserPersonCreatedVo,
	UserPersonUpdatedVo,
} from '../value-objects';

export class UserPerson {
	constructor(
		private readonly id: UserPersonIdVo,
		private readonly name: UserPersonNameVo,
		private readonly documentNumber: UserPersonDocumentNumberVo,
		private readonly documentType: UserPersonDocumentTypeVo,
		private readonly phone: UserPersonPhoneVo,
		private readonly address: UserPersonAddressVo,
		private readonly email: UserPersonEmailVo,
		private readonly personType: UserPersonTypeVo,
		private readonly createdAt?: UserPersonCreatedVo,
		private readonly updatedAt?: UserPersonUpdatedVo,
	) {}

	getId() {
		return this.id.getValue();
	}
	getName() {
		return this.name.getValue();
	}
	getDocumentNumber() {
		return this.documentNumber.getValue();
	}
	getDocumentType() {
		return this.documentType.getValue();
	}
	getPhone() {
		return this.phone.getValue();
	}
	getAddress() {
		return this.address.getValue();
	}
	getEmail() {
		return this.email.getValue();
	}
	getPersonType() {
		return this.personType.getValue();
	}
	getCreatedAt() {
		return this.createdAt ? this.createdAt.getValue() : undefined;
	}
	getUpdatedAt() {
		return this.updatedAt ? this.updatedAt.getValue() : undefined;
	}

	toPrimitives() {
		return {
			id: this.getId(),
			name: this.getName(),
			documentNumber: this.getDocumentNumber(),
			documentType: this.getDocumentType(),
			phone: this.getPhone(),
			address: this.getAddress(),
			email: this.getEmail(),
			personType: this.getPersonType(),
			createdAt: this.getCreatedAt(),
			updatedAt: this.getUpdatedAt(),
		};
	}
}
