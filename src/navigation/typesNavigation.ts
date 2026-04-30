import { Product } from "../types";

export type RootTabParamList = {
  Home: undefined;
  Detail: { product: Product };
  Cart: { prdocutsInCart: Product } | undefined;
  About: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { product: Product };
};
