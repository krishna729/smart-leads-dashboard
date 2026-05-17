export interface ILead {
  _id: string;
  name: string;
  email: string;
  status: "New" | "Contacted" | "Qualified" | "Lost";
  source: "Website" | "Instagram" | "Referral";
  createdAt: string;
}

export interface ILeadResponse {
  leads: ILead[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
}