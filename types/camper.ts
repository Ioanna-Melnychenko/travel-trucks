export type CamperFormType = 'alcove' | 'integrated' | 'panel_van' | 'semi_integrated';
export type EngineType = 'diesel' | 'petrol' | 'hybrid' | 'electric';
export type TransmissionType = 'automatic' | 'manual';

export interface Camper {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description?: string;
  form: CamperFormType;
  engine: EngineType;
  transmission: TransmissionType;
  length: string; width: string; height: string;
  tank: string; consumption: string;
  amenities: string[];
  coverImage: string;
  totalReviews: number;
} 

export interface GalleryItem {
  id: string;
  camperId: string;
  thumb: string;
  original: string;
  order: number;
}

export interface Review {
  id: string;
  camperId: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
  createdAt: string;
}

export interface CamperDetail extends Camper {
  gallery: GalleryItem[];
}

export interface CampersResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  items: Camper[];
}

export interface CamperFilters {
  location?: string;
  form?: CamperFormType;
  engine?: EngineType;
  transmission?: TransmissionType;
}

export interface BookingResponse {
  message: string;
}

export interface BookingRequest {
    name: string;
    email: string;
};