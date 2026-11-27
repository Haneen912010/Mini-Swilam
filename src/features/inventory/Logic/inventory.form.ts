
export type FormData = {
  name: string;
  sku: string;
  category: string;
  firstGrade: string;
  secondGrade: string;
  thirdGrade: string;
  reserved: string;
  unit: string;
  unitCost: string;
  minQuantity: string;
};

export const initialForm: FormData = {
  name: "",
  sku: "",
  category: "",
  firstGrade: "0",
  secondGrade: "0",
  thirdGrade: "0",
  reserved: "0",
  unit: "قطعة",
  unitCost: "0",
  minQuantity: "0",
};
