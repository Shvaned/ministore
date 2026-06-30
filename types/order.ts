export interface OrderRequestItem {
  productId: number;
  quantity: number;
}

export interface OrderRequest {
  items: OrderRequestItem[];
}

export interface OrderErrorItem {
  productId: number;
  requested: number;
  available: number;
}

export interface OrderErrorResponse {
  error: string;
  items: OrderErrorItem[];
}

export interface OrderSuccessResponse {
  success: true;
  orderId: number;
  message: string;
}
