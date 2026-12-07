export interface ProductRequestModel {
    productName: string;
    productDescription: string;
    sku: string;
    price: number;
    stockQuantity: number;
    imageUrl?: string | null; 
    productCategoryId: number;
    merchantId?: number | null;
}

export interface ProductResponseModel {
    id: number;
    productName: string;
    productDescription: string;
    sku: string;
    price: number;
    stockQuantity: number;
    imageUrl: string | null;
    isActive: boolean;
    productCategoryId: number;
    productCategoryName: string;
    merchantId: number | null;
    merchantName: string | null;
}
