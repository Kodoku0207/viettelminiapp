import { ReactNode } from "react";

export type OrderStatus = "pending" | "shipping" | "finish";

export type Options = {
  name: string;
  title: string;
  option: {
    value: string;
    label: string;
    checked?: boolean;
  }[];
};

export type CartProduct = {
  id: number;
  order: {
    quantity: number;
    note: string;
    [key: string]: any;
  };
};

export type Product = {
  id: number;
  imgProduct: string;
  nameProduct: string;
  salePrice: number | string;
  retailPrice: number | string;
  description: string;
  options: Options[];
};

export type wp_goi_cuoc = {
  id: number;
  post_id: number;
  loai_goi_cuoc: string;
  loai_goi_data_thang: string;
  loai_goi_data_ngay: string;
  loai_goi_data_khac: string;
  loai_goi_data_viettel_money: string;
  data_truy_cap: string;
  cuoc_phi: string;
  ma_goi: string;
  gui_den: number | string;
  thoi_han_su_dung: string;
  ap_dung_cho: string | string[];
};

export type wp_posts = {
  ID: number | string;
  post_author: string;
  post_date: Date | string;
  post_date_gmt: Date | string;
  post_content: string;
  post_title: string;
  post_excerpt: string;
  post_status: string;
  comment_status: string;
  ping_status: string;
  post_password: string;
  post_name: string;
  to_ping: string;
  pinged: string;
  post_modified: string;
  post_modified_gmt: string;
  post_content_filtered: string;
  post_parent: number | string;
  guid: string;
  menu_order: number | string;
  post_type: string;
  post_mime_type: string;
  comment_count: number | string;
  loai_goi_cuoc: string;
  loai_goi_data_thang: string;
  loai_goi_data_ngay: string;
  loai_goi_data_khac: string;
  loai_goi_data_viettel_money: string;
  data_truy_cap: string;
  cuoc_phi: string;
  ma_goi: string;
  gui_den: number | string;
  thoi_han_su_dung: string;
  ap_dung_cho: string | string[];
};

export type Store = {
  id: number;
  logoStore: string;
  bannerStore: string;
  nameStore: string;
  followers: number;
  address: string;
  type: "personal" | "business";
  categories: string[];
  listProducts: Product[];
};

export type StoreOrder = {
  status: OrderStatus;
  listOrder: CartProduct[];
  date: Date;
  address?: Address;
};

export type SectionProductsProps = {
  id?: number;
  title: string;
  watchMore?: boolean;
  pathBanner?: string;
  direction?: "vertical" | "horizontal";
  colPercentage?: number;
  children?: (data: Product | Store) => ReactNode;
  data: any;
  onChoose?: () => void;
};

export type OrderStoreProps = {
  keyStore: number;
  listPickupItems: { keyItem: number; quantity: number }[];
};

export type Address = {
  city: string;
  district: string;
  ward: string;
  detail: string;
};

export type HeaderType = {
  route?: string;
  hasLeftIcon?: boolean;
  title?: string;
  customTitle?: ReactNode;
  type?: "primary" | "secondary";
  rightIcon?: ReactNode;
};

export type AddressFormType = {
  name: "detail" | "city" | "district" | "ward";
  label: string;
  type: "text" | "select";
  placeholder: string;
  isValidate: boolean;
  errorMessage?: string;
};

export type ProductInfoPicked = {
  productId: number;
  isUpdate?: boolean;
};
export type GoiCuocInfoPicked = {
  post_id: number;
  isUpdate?: boolean;
};
