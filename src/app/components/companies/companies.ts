import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Company, Seller, Contract, Invoice } from '../models';

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './companies.html',
  styleUrls: ['./companies.css']
})
export class CompaniesComponent implements OnInit {
  companies: Company[] = [];
  filteredCompanies: Company[] = [];
  sellers: Seller[] = [];
  contracts: Contract[] = [];
  invoices: Invoice[] = [];
  
  searchTerm: string = '';
  industryFilter: string = '';
  statusFilter: string = '';
  
  showModal: boolean = false;
  showContractModal: boolean = false;
  showInvoiceModal: boolean = false;
  isEditing: boolean = false;
  editingCompany: Company | null = null;
  
  newCompany: Company = {
    id: 0,
    name: '',
    industry: '',
    website: '',
    logo: '',
    address: '',
    email: '',
    phone: '',
    contactPerson: '',
    status: 'active',
    createdDate: new Date().toISOString(),
    assignedSellerId: null
  };

  newContract: Contract = {
    id: 0,
    companyId: 0,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    status: 'active',
    contractValue: 0,
    description: '',
    createdDate: new Date().toISOString()
  };

  newInvoice: Invoice = {
    id: 0,
    contractId: 0,
    companyId: 0,
    invoiceNumber: '',
    amount: 0,
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: '',
    status: 'pending',
    description: '',
    createdDate: new Date().toISOString()
  };

  industries = [
    'Tecnología', 'Finanzas', 'Salud', 'Educación', 'Manufactura',
    'Retail', 'Energía', 'Construcción', 'Marketing', 'Consultoría'
  ];

  ngOnInit() {
    this.loadData();
    this.checkContractStatus();
  }

  loadData() {
    // Cargar empresas
    const savedCompanies = localStorage.getItem('crm_companies');
    if (savedCompanies) {
      this.companies = JSON.parse(savedCompanies);
    } else {
      this.companies = [
        {
          id: 1,
          name: 'Tech Solutions SA',
          industry: 'Tecnología',
          website: 'https://techsolutions.com',
          logo: '',
          address: 'Av. Tecnología 123, Ciudad',
          email: 'contacto@techsolutions.com',
          phone: '+1234567890',
          contactPerson: 'Ana García',
          status: 'active',
          createdDate: new Date().toISOString(),
          assignedSellerId: 1
        },
        {
          id: 2,
          name: 'Finanzas Corporativas',
          industry: 'Finanzas',
          website: 'https://finanzascorp.com',
          logo: '',
          address: 'Calle Financiera 456, Ciudad',
          email: 'info@finanzascorp.com',
          phone: '+1234567891',
          contactPerson: 'Carlos López',
          status: 'active',
          createdDate: new Date().toISOString(),
          assignedSellerId: 2
        }
      ];
      this.saveCompanies();
    }

    // Cargar vendedores
    const savedSellers = localStorage.getItem('crm_sellers');
    if (savedSellers) {
      this.sellers = JSON.parse(savedSellers);
    } else {
      this.sellers = [
        {
          id: 1,
          firstName: 'María',
          lastName: 'Rodríguez',
          email: 'maria@empresa.com',
          phone: '+1234567892',
          role: 'admin',
          profilePicture: '',
          status: 'active',
          hireDate: new Date().toISOString()
        },
        {
          id: 2,
          firstName: 'Juan',
          lastName: 'Pérez',
          email: 'juan@empresa.com',
          phone: '+1234567893',
          role: 'account_manager',
          profilePicture: '',
          status: 'active',
          hireDate: new Date().toISOString()
        }
      ];
      this.saveSellers();
    }

    // Cargar contratos
    const savedContracts = localStorage.getItem('crm_contracts');
    if (savedContracts) {
      this.contracts = JSON.parse(savedContracts);
    } else {
      this.contracts = [];
      this.saveContracts();
    }

    // Cargar facturas
    const savedInvoices = localStorage.getItem('crm_invoices');
    if (savedInvoices) {
      this.invoices = JSON.parse(savedInvoices);
    } else {
      this.invoices = [];
      this.saveInvoices();
    }

    this.applyFilters();
  }

  checkContractStatus() {
    const today = new Date();
    let needsUpdate = false;

    this.contracts.forEach(contract => {
      const endDate = new Date(contract.endDate);
      if (endDate < today && contract.status === 'active') {
        contract.status = 'expired';
        needsUpdate = true;
      }
    });

    if (needsUpdate) {
      this.saveContracts();
    }
  }

  applyFilters() {
    this.filteredCompanies = this.companies.filter(company => {
      const matchesSearch = !this.searchTerm || 
        company.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        company.contactPerson.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        company.email.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesIndustry = !this.industryFilter || company.industry === this.industryFilter;
      const matchesStatus = !this.statusFilter || company.status === this.statusFilter;

      return matchesSearch && matchesIndustry && matchesStatus;
    });
  }

  openModal(company?: Company) {
    this.isEditing = !!company;
    this.editingCompany = company || null;
    
    if (company) {
      this.newCompany = { ...company };
    } else {
      this.newCompany = {
        id: 0,
        name: '',
        industry: '',
        website: '',
        logo: '',
        address: '',
        email: '',
        phone: '',
        contactPerson: '',
        status: 'active',
        createdDate: new Date().toISOString(),
        assignedSellerId: null
      };
    }
    
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.isEditing = false;
    this.editingCompany = null;
  }

  openContractModal(company?: Company) {
    if (company) {
      this.newContract.companyId = company.id;
    } else {
      this.newContract.companyId = 0;
    }
    this.showContractModal = true;
  }

  closeContractModal() {
    this.showContractModal = false;
    this.newContract = {
      id: 0,
      companyId: 0,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      status: 'active',
      contractValue: 0,
      description: '',
      createdDate: new Date().toISOString()
    };
  }

  openInvoiceModal(contract: Contract) {
    this.newInvoice.contractId = contract.id;
    this.newInvoice.companyId = contract.companyId;
    this.newInvoice.invoiceNumber = `INV-${Date.now()}`;
    this.showInvoiceModal = true;
  }

  closeInvoiceModal() {
    this.showInvoiceModal = false;
    this.newInvoice = {
      id: 0,
      contractId: 0,
      companyId: 0,
      invoiceNumber: '',
      amount: 0,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: '',
      status: 'pending',
      description: '',
      createdDate: new Date().toISOString()
    };
  }

  saveCompany() {
    if (!this.newCompany.name?.trim()) {
      alert('Por favor ingresa el nombre de la empresa');
      return;
    }
    
    if (!this.newCompany.industry?.trim()) {
      alert('Por favor selecciona una industria');
      return;
    }
    
    if (!this.newCompany.contactPerson?.trim()) {
      alert('Por favor ingresa la persona de contacto');
      return;
    }
    
    if (!this.newCompany.email?.trim()) {
      alert('Por favor ingresa el email de contacto');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.newCompany.email)) {
      alert('Por favor ingresa un email válido');
      return;
    }

    if (this.newCompany.assignedSellerId) {
      this.newCompany.assignedSellerId = Number(this.newCompany.assignedSellerId);
    }

    if (this.isEditing && this.editingCompany) {
      const index = this.companies.findIndex(c => c.id === this.editingCompany!.id);
      if (index !== -1) {
        this.companies[index] = { ...this.newCompany };
      }
    } else {
      this.newCompany.id = Math.max(0, ...this.companies.map(c => c.id)) + 1;
      this.newCompany.createdDate = new Date().toISOString();
      this.companies.push({ ...this.newCompany });
    }

    this.saveCompanies();
    this.applyFilters();
    this.closeModal();
  }

  saveContract() {
    if (!this.newContract.companyId) {
      alert('Por favor selecciona una empresa');
      return;
    }

    if (!this.newContract.endDate) {
      alert('Por favor ingresa la fecha de finalización');
      return;
    }

    const startDate = new Date(this.newContract.startDate);
    const endDate = new Date(this.newContract.endDate);
    
    if (endDate <= startDate) {
      alert('La fecha de finalización debe ser posterior a la fecha de inicio');
      return;
    }

    const today = new Date();
    this.newContract.status = endDate < today ? 'expired' : 'active';

    if (this.newContract.id === 0) {
      this.newContract.id = Math.max(0, ...this.contracts.map(c => c.id)) + 1;
      this.contracts.push({ ...this.newContract });
    }

    this.saveContracts();
    this.closeContractModal();
  }

  saveInvoice() {
    if (!this.newInvoice.contractId) {
      alert('Por favor selecciona un contrato');
      return;
    }

    if (!this.newInvoice.amount || this.newInvoice.amount <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    if (this.newInvoice.id === 0) {
      this.newInvoice.id = Math.max(0, ...this.invoices.map(i => i.id)) + 1;
      this.invoices.push({ ...this.newInvoice });
    }

    this.saveInvoices();
    this.closeInvoiceModal();
  }

  getCompanyContracts(companyId: number): Contract[] {
    return this.contracts.filter(contract => contract.companyId === companyId);
  }

  getContractInvoices(contractId: number): Invoice[] {
    return this.invoices.filter(invoice => invoice.contractId === contractId);
  }

  hasActiveContracts(companyId: number): boolean {
    return this.contracts.some(contract => 
      contract.companyId === companyId && contract.status === 'active'
    );
  }

  deleteCompany(companyId: number) {
    if (this.hasActiveContracts(companyId)) {
      alert('No se puede eliminar la empresa porque tiene contratos activos');
      return;
    }

    if (confirm('¿Estás seguro de que deseas eliminar esta empresa?')) {
      this.companies = this.companies.filter(c => c.id !== companyId);
      this.contracts = this.contracts.filter(c => c.companyId !== companyId);
      this.invoices = this.invoices.filter(i => i.companyId !== companyId);
      
      this.saveCompanies();
      this.saveContracts();
      this.saveInvoices();
      this.applyFilters();
    }
  }

  deleteContract(contractId: number) {
    const contract = this.contracts.find(c => c.id === contractId);
    
    if (!contract) return;

    if (contract.status === 'active') {
      alert('No se puede eliminar un contrato activo');
      return;
    }

    if (confirm('¿Estás seguro de que deseas eliminar este contrato?')) {
      this.contracts = this.contracts.filter(c => c.id !== contractId);
      this.invoices = this.invoices.filter(i => i.contractId !== contractId);
      
      this.saveContracts();
      this.saveInvoices();
    }
  }

  getAssignedSeller(company: Company): Seller | undefined {
    if (!company.assignedSellerId) return undefined;
    return this.sellers.find(s => s.id === company.assignedSellerId);
  }

  onLogoChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.newCompany.logo = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  private saveCompanies() {
    localStorage.setItem('crm_companies', JSON.stringify(this.companies));
  }

  private saveSellers() {
    localStorage.setItem('crm_sellers', JSON.stringify(this.sellers));
  }

  private saveContracts() {
    localStorage.setItem('crm_contracts', JSON.stringify(this.contracts));
  }

  private saveInvoices() {
    localStorage.setItem('crm_invoices', JSON.stringify(this.invoices));
  }
}