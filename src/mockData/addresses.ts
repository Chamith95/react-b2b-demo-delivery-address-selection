import { PrimaryStatus, type ApiAddress, ExtraFieldName } from '../utils/types';

const mockApiAddresses: ApiAddress[] = [
  {
    id: 18,
    firstName: "John",
    lastName: "Doe",
    phoneNumber: "15551234567",
    zipCode: "78759",
    addressLine1: "123 Example Street",
    addressline2: "Building 4",
    city: "Austin",
    stateName: "Texas",
    countryName: "United States",
    stateCode: "TX",
    countryCode: "US",
    companyId: 364336,
    isBilling: false,
    isShipping: true,
    isDefaultBilling: false,
    isDefaultShipping: true,
    label: "Home",
    externalId: "home-001",
    extraFields: {
      fieldName: ExtraFieldName.IS_PRIMARY,
      fieldValue: PrimaryStatus.PRIMARY
    }
  },
  {
    id: 19,
    firstName: "John",
    lastName: "Doe",
    phoneNumber: "15559876543",
    zipCode: "10001",
    addressLine1: "456 Business Avenue",
    addressline2: "Suite 200",
    city: "New York",
    stateName: "New York",
    countryName: "United States",
    stateCode: "NY",
    countryCode: "US",
    companyId: 364336,
    isBilling: true,
    isShipping: true,
    isDefaultBilling: true,
    isDefaultShipping: false,
    label: "Office",
    externalId: "office-001",
    extraFields: {
      fieldName: ExtraFieldName.IS_PRIMARY,
      fieldValue: PrimaryStatus.NOT_PRIMARY
    }
  },
  {
    id: 20,
    firstName: "John",
    lastName: "Doe",
    phoneNumber: "15555555555",
    zipCode: "90210",
    addressLine1: "789 Warehouse District",
    city: "Los Angeles",
    stateName: "California",
    countryName: "United States",
    stateCode: "CA",
    countryCode: "US",
    companyId: 364336,
    isBilling: false,
    isShipping: true,
    isDefaultBilling: false,
    isDefaultShipping: false,
    label: "Warehouse",
    externalId: "warehouse-001",
    extraFields: {
      fieldName: ExtraFieldName.IS_PRIMARY,
      fieldValue: PrimaryStatus.NOT_PRIMARY
    }
  }
];

export { mockApiAddresses };
