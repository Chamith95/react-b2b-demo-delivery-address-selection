import { ExtraFieldName, PrimaryStatus, type Address, type AddressInput, type ApiAddress } from '../utils/types';
import { transformApiAddress, transformToApiCreateRequest } from '../utils/helpers';
import { mockApiAddresses } from '../mockData/addresses';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getSavedAddresses = async (): Promise<Address[]> => {
  await delay(500); 
  return mockApiAddresses.map(transformApiAddress);
};


export const addAddress = async (input: AddressInput, isPrimary: boolean = false): Promise<Address> => {
  await delay(300); 

  // If no addresses exist, mark the first one as primary
  const shouldBePrimary = isPrimary || mockApiAddresses.length === 0;
  const createRequest = transformToApiCreateRequest(input, 1, shouldBePrimary);
  
  const mockApiResponse: ApiAddress = {
    id: Date.now(),
    ...createRequest
  };
  
  mockApiAddresses.push(mockApiResponse);
  const newAddress = transformApiAddress(mockApiResponse);
  
  return newAddress;
};

export const editAddress = async (addressId: string, input: AddressInput): Promise<Address> => {
  await delay(300);

  const addressIndex = mockApiAddresses.findIndex(addr => addr?.id?.toString() === addressId);
  if (addressIndex === -1 || mockApiAddresses[addressIndex] === undefined) {
    throw new Error('Address not found');
  }
  
  const existingAddress = mockApiAddresses[addressIndex];
  const isCurrentlyPrimary = existingAddress.extraFields?.fieldName === ExtraFieldName.IS_PRIMARY && existingAddress.extraFields?.fieldValue === PrimaryStatus.PRIMARY;
  const updateRequest = transformToApiCreateRequest(input, existingAddress.companyId, isCurrentlyPrimary);
  
  const updatedApiAddress: ApiAddress = {
    ...existingAddress,
    firstName: updateRequest.firstName,
    lastName: updateRequest.lastName,
    phoneNumber: updateRequest.phoneNumber,
    zipCode: updateRequest.zipCode,
    addressLine1: updateRequest.addressLine1,
    addressline2: updateRequest.addressline2,
    city: updateRequest.city,
    stateName: updateRequest.stateName,
    countryName: updateRequest.countryName,
    stateCode: updateRequest.stateCode,
    countryCode: updateRequest.countryCode,
    label: updateRequest.label,
    externalId: updateRequest.externalId,
    extraFields: updateRequest.extraFields,
  };
  
  mockApiAddresses[addressIndex] = updatedApiAddress;
  return transformApiAddress(updatedApiAddress);
};

export const setPrimaryAddress = async (addressId: string): Promise<Address> => {
  await delay(300);

  const addressIndex = mockApiAddresses.findIndex(addr => addr?.id?.toString() === addressId);
  if (addressIndex === -1 || mockApiAddresses[addressIndex] === undefined) {
    throw new Error('Address not found');
  }
  

  // Remove primary status from all addresses
  mockApiAddresses.forEach(addr => {
    if (addr.extraFields && addr.extraFields.fieldName === ExtraFieldName.IS_PRIMARY) {
      addr.extraFields.fieldValue = PrimaryStatus.NOT_PRIMARY;
    }
  });
  
  // Set the selected address as primary
  const targetAddress = mockApiAddresses[addressIndex];
  targetAddress.extraFields = {
    fieldName: ExtraFieldName.IS_PRIMARY,
    fieldValue: PrimaryStatus.PRIMARY
  };
  
  return transformApiAddress(targetAddress);
};

export const deleteAddress = async (addressId: string): Promise<void> => {
  await delay(300);

  const addressIndex = mockApiAddresses.findIndex(addr => addr?.id?.toString() === addressId);
  if (addressIndex === -1 || mockApiAddresses[addressIndex] === undefined) {
    throw new Error('Address not found');
  }
  mockApiAddresses.splice(addressIndex, 1);
};

