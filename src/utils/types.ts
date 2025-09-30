
export enum ExtraFieldName {
  IS_PRIMARY = 'is_primary'
}

export enum PrimaryStatus {
  PRIMARY = 'true',
  NOT_PRIMARY = 'false'
}

// BigCommerce B2B Edition API Address Structure
export interface ApiAddress {
  id?: number;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  zipCode: string;
  addressLine1: string;
  addressline2?: string;
  city: string;
  stateName: string;
  countryName: string;
  stateCode: string;
  countryCode: string;
  companyId: number;
  isBilling: boolean;
  isShipping: boolean;
  isDefaultBilling: boolean;
  isDefaultShipping: boolean;
  label: string;
  externalId?: string;
  extraFields?: {
    fieldName: string;
    fieldValue: string;
  };
}

export type ApiAddressCreateRequest = Omit<ApiAddress, 'id'>;

// Internal application structure
export interface Address {
  id: string;
  label: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postcode: string;
  isPrimary?: boolean;
  firstName?: string;
  lastName?: string;
  phone?: string;
  country?: string;
  countryCode?: string;
  stateCode?: string;
  companyId?: number;
  isBilling?: boolean;
  isShipping?: boolean;
  isDefaultBilling?: boolean;
  isDefaultShipping?: boolean;
  externalId?: string;
}

export interface AddressInput {
  label: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postcode: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  country?: string;
  countryCode?: string;
  stateCode?: string;
}
