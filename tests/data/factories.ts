import { faker } from '@faker-js/faker';
import { PRODUCTS } from './products';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function makeCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}

/** Набір різних товарів каталогу: від min до max позицій. */
export function makeCart(min = 2, max = 4): string[] {
  return faker.helpers.arrayElements([...PRODUCTS], { min, max });
}
