import { Component } from '@angular/core';

interface RestaurantOrder {
  id: string;
  customer: string;
  phone: string;
  type: 'Dine-in' | 'Takeaway';
  table: string;
  items: number;
  amount: number;
  status: 'New' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';
  payment: 'Paid' | 'Pending';
  time: string;
}

@Component({
  imports: [],
  selector: 'app-orders',
  styleUrl: './orders.scss',
  templateUrl: './orders.html',
})
export class Orders {
  searchText = '';
  selectedFilter = 'All';
  selectedType = 'All';

  orders: RestaurantOrder[] = [
    {
      id: 'ORD-1024',
      customer: 'Rahul Sharma',
      phone: '9876543210',
      type: 'Dine-in',
      table: 'Table 04',
      items: 3,
      amount: 850,
      status: 'Preparing',
      payment: 'Pending',
      time: '12:42 PM',
    },
    {
      id: 'ORD-1025',
      customer: 'Priya Verma',
      phone: '9876543211',
      type: 'Takeaway',
      table: '-',
      items: 2,
      amount: 420,
      status: 'Ready',
      payment: 'Paid',
      time: '12:48 PM',
    },
    {
      id: 'ORD-1026',
      customer: 'Amit Singh',
      phone: '9876543212',
      type: 'Dine-in',
      table: 'Table 02',
      items: 5,
      amount: 1250,
      status: 'New',
      payment: 'Pending',
      time: '12:55 PM',
    },
    {
      id: 'ORD-1027',
      customer: 'Neha Gupta',
      phone: '9876543213',
      type: 'Takeaway',
      table: '-',
      items: 4,
      amount: 960,
      status: 'Completed',
      payment: 'Paid',
      time: '01:05 PM',
    },
    {
      id: 'ORD-1028',
      customer: 'Vikas Kumar',
      phone: '9876543214',
      type: 'Dine-in',
      table: 'Table 07',
      items: 2,
      amount: 580,
      status: 'Cancelled',
      payment: 'Pending',
      time: '01:12 PM',
    },
  ];

  get filteredOrders() {
    return this.orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(this.searchText.toLowerCase()) ||
        order.customer.toLowerCase().includes(this.searchText.toLowerCase()) ||
        order.phone.includes(this.searchText);

      const matchesStatus = this.selectedFilter === 'All' || order.status === this.selectedFilter;

      const matchesType = this.selectedType === 'All' || order.type === this.selectedType;

      return matchesSearch && matchesStatus && matchesType;
    });
  }

  get totalOrders() {
    return this.orders.length;
  }

  get pendingOrders() {
    return this.orders.filter((o) => o.status === 'New' || o.status === 'Preparing').length;
  }

  get readyOrders() {
    return this.orders.filter((o) => o.status === 'Ready').length;
  }

  get completedOrders() {
    return this.orders.filter((o) => o.status === 'Completed').length;
  }

  setFilter(filter: string) {
    this.selectedFilter = filter;
  }

  setType(type: string) {
    this.selectedType = type;
  }

  updateStatus(order: RestaurantOrder) {
    const flow: RestaurantOrder['status'][] = ['New', 'Preparing', 'Ready', 'Completed'];

    const index = flow.indexOf(order.status);

    if (index !== -1 && index < flow.length - 1) {
      order.status = flow[index + 1];
    }
  }

  cancelOrder(order: RestaurantOrder) {
    if (order.status !== 'Completed' && order.status !== 'Cancelled') {
      order.status = 'Cancelled';
    }
  }

  viewOrder(order: RestaurantOrder) {
    alert(
      `Order: ${order.id}\nCustomer: ${order.customer}\n` +
        `Type: ${order.type}\nItems: ${order.items}\n` +
        `Amount: ₹${order.amount}\nStatus: ${order.status}`,
    );
  }
}
