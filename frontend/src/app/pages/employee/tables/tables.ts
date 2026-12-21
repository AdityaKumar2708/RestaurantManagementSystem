import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface RestaurantTable {
  id: number;
  name: string;
  capacity: number;
  status: 'Available' | 'Occupied' | 'Inactive';
  occupiedSince?: string;
  qrCode: string;
}

@Component({
  selector: 'app-tables',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tables.html',
  styleUrl: './tables.scss',
})
export class Tables {
  searchText = '';
  activeFilter = 'All';
  showAddModal = false;
  showQrModal = false;
  selectedTable: RestaurantTable | null = null;

  tableName = '';
  tableCapacity = 4;

  tables: RestaurantTable[] = [
    { id: 1, name: 'Table 01', capacity: 4, status: 'Available', qrCode: 'QR-001' },
    {
      id: 2,
      name: 'Table 02',
      capacity: 2,
      status: 'Occupied',
      occupiedSince: '12:30 PM',
      qrCode: 'QR-002',
    },
    { id: 3, name: 'Table 03', capacity: 6, status: 'Available', qrCode: 'QR-003' },
    {
      id: 4,
      name: 'Table 04',
      capacity: 4,
      status: 'Occupied',
      occupiedSince: '01:15 PM',
      qrCode: 'QR-004',
    },
    { id: 5, name: 'Table 05', capacity: 2, status: 'Inactive', qrCode: 'QR-005' },
    { id: 6, name: 'Table 06', capacity: 8, status: 'Available', qrCode: 'QR-006' },
    { id: 7, name: 'Table 07', capacity: 4, status: 'Available', qrCode: 'QR-007' },
    {
      id: 8,
      name: 'Table 08',
      capacity: 6,
      status: 'Occupied',
      occupiedSince: '02:00 PM',
      qrCode: 'QR-008',
    },
  ];

  get filteredTables() {
    return this.tables.filter((table) => {
      const matchesSearch =
        table.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        table.id.toString().includes(this.searchText);

      const matchesFilter = this.activeFilter === 'All' || table.status === this.activeFilter;

      return matchesSearch && matchesFilter;
    });
  }

  get availableCount() {
    return this.tables.filter((t) => t.status === 'Available').length;
  }

  get occupiedCount() {
    return this.tables.filter((t) => t.status === 'Occupied').length;
  }

  get inactiveCount() {
    return this.tables.filter((t) => t.status === 'Inactive').length;
  }

  openAddModal() {
    this.tableName = '';
    this.tableCapacity = 4;
    this.showAddModal = true;
  }

  addTable() {
    if (!this.tableName.trim() || this.tableCapacity < 1) {
      return;
    }

    const id = this.tables.length ? Math.max(...this.tables.map((t) => t.id)) + 1 : 1;

    this.tables.push({
      id,
      name: this.tableName.trim(),
      capacity: this.tableCapacity,
      status: 'Available',
      qrCode: `QR-${String(id).padStart(3, '0')}`,
    });

    this.showAddModal = false;
  }

  toggleStatus(table: RestaurantTable) {
    table.status = table.status === 'Inactive' ? 'Available' : 'Inactive';
  }

  markAvailable(table: RestaurantTable) {
    table.status = 'Available';
    table.occupiedSince = undefined;
  }

  openQr(table: RestaurantTable) {
    this.selectedTable = table;
    this.showQrModal = true;
  }

  closeQr() {
    this.showQrModal = false;
    this.selectedTable = null;
  }
}
