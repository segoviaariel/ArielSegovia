export interface FinancialProduct {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

export interface ProductsResponse {
  data: FinancialProduct[];
}

export interface ProductCreateRequest extends FinancialProduct {}

export type ProductUpdateRequest = Omit<FinancialProduct, 'id'>;

export interface MessageResponse {
  message: string;
}
