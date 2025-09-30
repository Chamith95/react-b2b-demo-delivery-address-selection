import { 
  DEFAULT_COUNTRY, 
  DEFAULT_COUNTRY_CODE, 
  DEFAULT_STATE_CODE,
  DEFAULT_COMPANY_ID,
  DEFAULT_LABEL,
  DEFAULT_EXTERNAL_ID_PREFIX,
} from './constants';
import { PrimaryStatus, type Address, type ApiAddress, type AddressInput, type ApiAddressCreateRequest, ExtraFieldName } from './types';


export const transformApiAddress = (apiAddress: ApiAddress): Address => {
  let isPrimary = false;
  if (apiAddress.extraFields && apiAddress.extraFields.fieldName === ExtraFieldName.IS_PRIMARY) {
    isPrimary = apiAddress.extraFields.fieldValue === PrimaryStatus.PRIMARY;
  }

  return {
    id: apiAddress.id?.toString() || '',
    label: apiAddress.label,
    addressLine1: apiAddress.addressLine1,
    addressLine2: apiAddress.addressline2,
    city: apiAddress.city,
    state: apiAddress.stateName,
    postcode: apiAddress.zipCode,
    isPrimary: isPrimary,
    firstName: apiAddress.firstName,
    lastName: apiAddress.lastName,
    phone: apiAddress.phoneNumber,
    country: apiAddress.countryName,
    countryCode: apiAddress.countryCode,
    stateCode: apiAddress.stateCode,
    companyId: apiAddress.companyId,
    isBilling: apiAddress.isBilling,
    isShipping: apiAddress.isShipping,
    isDefaultBilling: apiAddress.isDefaultBilling,
    isDefaultShipping: apiAddress.isDefaultShipping,
    externalId: apiAddress.externalId,
  };
};


export const transformToApiCreateRequest = (
  address: AddressInput, 
  companyId: number = DEFAULT_COMPANY_ID, 
  isPrimary: boolean = false
): ApiAddressCreateRequest => {
  return {
    firstName: address.firstName || 'John',
    lastName: address.lastName || 'Doe',
    phoneNumber: address.phone,
    zipCode: address.postcode,
    addressLine1: address.addressLine1,
    addressline2: address.addressLine2,
    city: address.city,
    stateName: address.state,
    countryName: address.country || DEFAULT_COUNTRY,
    stateCode: address.stateCode || DEFAULT_STATE_CODE,
    countryCode: address.countryCode || DEFAULT_COUNTRY_CODE,
    companyId: companyId,
    isBilling: false,
    isShipping: true,
    isDefaultBilling: false,
    isDefaultShipping: isPrimary,
    label: address.label || DEFAULT_LABEL,
    externalId: `${DEFAULT_EXTERNAL_ID_PREFIX}-${Date.now()}`,
    extraFields: {
      fieldName: ExtraFieldName.IS_PRIMARY,
      fieldValue: isPrimary ? PrimaryStatus.PRIMARY : PrimaryStatus.NOT_PRIMARY
    }
  };
};

export const transformApiAddresses = (apiAddresses: ApiAddress[]): Address[] => {
  return apiAddresses.map(transformApiAddress);
};


