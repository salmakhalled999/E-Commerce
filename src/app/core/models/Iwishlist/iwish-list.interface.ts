import { Iproduct } from "../Iproduct/iproduct.interface";

export interface IwishList{
  status: string;
  message: string;
  data: Iproduct[];
}
