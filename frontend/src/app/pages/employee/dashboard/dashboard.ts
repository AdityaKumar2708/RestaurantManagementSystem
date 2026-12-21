import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  today = new Date();

  stats = [
    {
      title: "Today's Sales",
      value: '₹24,850',
      change: '+12.8%',
      icon: '₹',
      color: 'orange',
      note: 'vs yesterday',
    },
    {
      title: 'Total Orders',
      value: '186',
      change: '+8.4%',
      icon: '▤',
      color: 'blue',
      note: 'vs yesterday',
    },
    {
      title: 'Pending Orders',
      value: '12',
      change: 'Live',
      icon: '◷',
      color: 'yellow',
      note: 'need attention',
    },
    {
      title: 'Active Tables',
      value: '08 / 20',
      change: '40%',
      icon: '▥',
      color: 'green',
      note: 'currently occupied',
    },
  ];

  salesData = [
    { day: 'Mon', amount: 35 },
    { day: 'Tue', amount: 55 },
    { day: 'Wed', amount: 42 },
    { day: 'Thu', amount: 72 },
    { day: 'Fri', amount: 60 },
    { day: 'Sat', amount: 90 },
    { day: 'Sun', amount: 78 },
  ];

  recentOrders = [
    {
      id: '#ORD-1024',
      customer: 'Rahul Sharma',
      type: 'Dine-in',
      items: 3,
      amount: 850,
      status: 'Preparing',
      time: '12:42 PM',
    },
    {
      id: '#ORD-1023',
      customer: 'Priya Verma',
      type: 'Takeaway',
      items: 2,
      amount: 420,
      status: 'Ready',
      time: '12:38 PM',
    },
    {
      id: '#ORD-1022',
      customer: 'Amit Singh',
      type: 'Dine-in',
      items: 5,
      amount: 1250,
      status: 'Completed',
      time: '12:30 PM',
    },
    {
      id: '#ORD-1021',
      customer: 'Neha Gupta',
      type: 'Takeaway',
      items: 1,
      amount: 280,
      status: 'Pending',
      time: '12:25 PM',
    },
    {
      id: '#ORD-1020',
      customer: 'Rohit Kumar',
      type: 'Dine-in',
      items: 4,
      amount: 980,
      status: 'Preparing',
      time: '12:18 PM',
    },
  ];

  popularItems = [
    { name: 'Paneer Butter Masala', category: 'Main Course', sold: 48, amount: '₹14,400' },
    { name: 'Veg Biryani', category: 'Rice & Biryani', sold: 36, amount: '₹9,000' },
    { name: 'Butter Naan', category: 'Breads', sold: 32, amount: '₹3,200' },
    { name: 'Cold Coffee', category: 'Beverages', sold: 27, amount: '₹4,050' },
  ];

  get maxSales() {
    return Math.max(...this.salesData.map((item) => item.amount));
  }

  get formattedDate() {
    return this.today.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  quickAction(action: string) {
    console.log('Quick action:', action);
  }

  viewAllOrders() {
    console.log('Navigate to all orders');
  }
}
