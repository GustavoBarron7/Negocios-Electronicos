import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as XLSX from 'xlsx';

interface Seller {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  status: string;
  profilePicture?: string;
  hireDate: string;
}

@Component({
  selector: 'app-sellers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sellers.html',
  styleUrls: ['./sellers.css']
})
export class SellersComponent implements OnInit {
  sellers: Seller[] = [];
  filteredSellers: Seller[] = [];

  showModal: boolean = false;
  isEditing: boolean = false;
  editingSeller: Seller | null = null;

  newSeller: Seller = this.getEmptySeller();

  searchTerm: string = '';
  roleFilter: string = '';
  statusFilter: string = '';

  ngOnInit() {
    this.loadSellers();
  }

  getEmptySeller(): Seller {
    return {
      id: 0,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: 'account_manager',
      status: 'active',
      profilePicture: '',
      hireDate: new Date().toISOString()
    };
  }

  loadSellers() {
    const savedSellers = localStorage.getItem('crm_sellers');
    if (savedSellers) {
      this.sellers = JSON.parse(savedSellers);
    } else {
      this.sellers = []; // No mostrar vendedores vacíos
    }
    this.applyFilters();
  }

  applyFilters() {
    this.filteredSellers = this.sellers.filter(seller => {
      const matchesSearch = !this.searchTerm ||
        seller.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        seller.lastName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        seller.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesRole = !this.roleFilter || seller.role === this.roleFilter;
      const matchesStatus = !this.statusFilter || seller.status === this.statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  openModal(seller?: Seller) {
    this.isEditing = !!seller;
    this.editingSeller = seller || null;
    this.newSeller = seller ? { ...seller } : this.getEmptySeller();
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.isEditing = false;
    this.editingSeller = null;
    this.newSeller = this.getEmptySeller();
  }

  saveSeller() {
    if (!this.newSeller.firstName.trim() || !this.newSeller.lastName.trim() || !this.newSeller.email.trim()) {
      alert('Por favor completa los campos obligatorios');
      return;
    }

    if (this.isEditing && this.editingSeller) {
      const index = this.sellers.findIndex(s => s.id === this.editingSeller!.id);
      if (index !== -1) this.sellers[index] = { ...this.newSeller };
    } else {
      this.newSeller.id = Math.max(0, ...this.sellers.map(s => s.id)) + 1;
      this.sellers.push({ ...this.newSeller });
    }

    this.saveSellers();
    this.applyFilters();
    this.closeModal();
  }

  deleteSeller(id: number) {
    if (confirm('¿Deseas eliminar este vendedor?')) {
      this.sellers = this.sellers.filter(s => s.id !== id);
      this.saveSellers();
      this.applyFilters();
    }
  }

  clearSellers() {
    if (confirm('¿Deseas eliminar todos los vendedores?')) {
      this.sellers = [];
      this.saveSellers();
      this.applyFilters();
    }
  }

  onProfilePictureChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => this.newSeller.profilePicture = e.target.result;
      reader.readAsDataURL(file);
    }
  }

  onExcelImport(event: any) {
    const target: DataTransfer = <DataTransfer>(event.target);
    if (target.files.length !== 1) return;

    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      const bstr: string = e.target.result;
      const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });
      const wsname: string = wb.SheetNames[0];
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws, { header: 1 }) as any[][];

      // Obtener encabezados y filas
      const headers = data[0];
      const rows = data.slice(1);

      // Limpiar lista antes de importar
      this.sellers = [];

      rows.forEach((row: any[]) => {
        const seller: Seller = {
          id: Math.max(0, ...this.sellers.map(s => s.id)) + 1,
          firstName: row[0] || '',
          lastName: row[0] || '', // Asumimos todo en "Nombre" si solo hay uno
          email: row[1] || '',
          phone: '',
          role: row[2] || 'account_manager',
          status: row[3] || 'active',
          profilePicture: '',
          hireDate: new Date().toISOString()
        };
        this.sellers.push(seller);
      });

      this.saveSellers();
      this.applyFilters();
    };
    reader.readAsBinaryString(target.files[0]);
  }

  private saveSellers() {
    localStorage.setItem('crm_sellers', JSON.stringify(this.sellers));
  }
}
