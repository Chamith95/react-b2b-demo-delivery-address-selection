# BigCommerce B2B Address Demo

A React TypeScript demo implementing saved delivery addresses for checkout using Vite and Material-UI 5.



## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`


## API Integration

Replace mock services in `src/services/addressApi.ts` with real BigCommerce B2B Edition APIs.

### Address Structure
The address structure matches BigCommerce B2B Edition format which makes future wiring to API endpoints easier:

```typescript
interface ApiAddress {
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
```

**Note**: The `extraFields` object is used to store custom values like:
- `is_primary` - Primary address flag ("true"/"false")


Reference: [BigCommerce B2B Edition Address API](https://developer.bigcommerce.com/b2b-edition/apis/rest-management/address)

 
 ## Assumptions

- **Mock Data**: Uses in-memory storage with simulated API delays (300-500ms)
- **Primary Address**: First address is marked as primary by default
- **Validation**: Client-side validation for required fields only
- **Hardcoded Fields**: Some address fields which are needed in BigCommerce APIs are hardcoded for demo purposes:
  - `companyId`: Always set to `364336`
  - `countryName`: Always set to `"United States"`
  - `countryCode`: Always set to `"US"`
  - `isBilling`: Always set to `false`
  - `isShipping`: Always set to `true`
  - `isDefaultBilling`: Always set to `false`
  - `externalId`: Auto-generated timestamp-based ID
