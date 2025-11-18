// src/app/models.ts
export interface Company {
  id: number;
  name: string;
  industry: string;
  website?: string;
  logo?: string;
  address?: string;
  email: string;
  phone?: string;
  contactPerson: string;
  status: 'active' | 'inactive';
  createdDate: string;
  assignedSellerId?: number | null;  // Cambiar esto para aceptar null
}

export interface Seller {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  profilePicture?: string;
  status: 'active' | 'inactive';
  hireDate: string;
}

export interface Deal {
  id: number;
  title: string;
  companyId: number;
  sellerId: number;
  amount: number;
  stage: 'prospect' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  probability: number;
  expectedClose: string;
  description: string;
  createdDate: string;
}

export interface Activity {
  id: number;
  dealId: number;
  sellerId: number;
  type: 'call' | 'email' | 'meeting' | 'demo' | 'proposal';
  description: string;
  date: string;
  duration?: number;
  notes: string;
}


export interface Contract {
  id: number;
  companyId: number;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'cancelled';
  contractValue: number;
  description: string;
  createdDate: string;
}

export interface Invoice {
  id: number;
  contractId: number;
  companyId: number;
  invoiceNumber: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue';
  description: string;
  createdDate: string;
}