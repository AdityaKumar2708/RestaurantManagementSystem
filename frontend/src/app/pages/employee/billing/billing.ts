import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface MenuItem {
  id: number;
  name: string;
  category: string;
  type: 'Veg' | 'Non-Veg';
  price: number;
  icon: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './billing.html',
  styleUrl: './billing.scss',
})
export class Billing {
  orderType: 'Dine-in' | 'Takeaway' = 'Dine-in';
  paymentMethod = 'Cash';
  customerName = '';
  customerPhone = '';
  tableNumber = '';
  searchText = '';
  selectedCategory = 'All';
  foodFilter = 'All';
  cart: CartItem[] = [];

  categories = ['All', 'Starters', 'Main Course', 'Breads', 'Rice', 'Beverages', 'Desserts'];

  menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Paneer Butter Masala',
      category: 'Main Course',
      type: 'Veg',
      price: 280,
      icon: '🍛',
    },
    {
      id: 2,
      name: 'Butter Chicken',
      category: 'Main Course',
      type: 'Non-Veg',
      price: 350,
      icon: '🍗',
    },
    { id: 3, name: 'Veg Spring Roll', category: 'Starters', type: 'Veg', price: 180, icon: '🥟' },
    { id: 4, name: 'Chicken Tikka', category: 'Starters', type: 'Non-Veg', price: 260, icon: '🍢' },
    { id: 5, name: 'Butter Naan', category: 'Breads', type: 'Veg', price: 60, icon: '🫓' },
    { id: 6, name: 'Veg Biryani', category: 'Rice', type: 'Veg', price: 220, icon: '🍚' },
    { id: 7, name: 'Cold Coffee', category: 'Beverages', type: 'Veg', price: 120, icon: '🥤' },
    { id: 8, name: 'Gulab Jamun', category: 'Desserts', type: 'Veg', price: 100, icon: '🍮' },
  ];

  get filteredItems(): MenuItem[] {
    return this.menuItems.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesCategory =
        this.selectedCategory === 'All' || item.category === this.selectedCategory;
      const matchesFood = this.foodFilter === 'All' || item.type === this.foodFilter;

      return matchesSearch && matchesCategory && matchesFood;
    });
  }

  addToCart(item: MenuItem) {
    const existing = this.cart.find((cartItem) => cartItem.id === item.id);

    if (existing) {
      existing.quantity++;
    } else {
      this.cart.push({ ...item, quantity: 1 });
    }
  }

  increaseQuantity(item: CartItem) {
    item.quantity++;
  }

  decreaseQuantity(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.cart = this.cart.filter((cartItem) => cartItem.id !== item.id);
    }
  }

  get subtotal(): number {
    return this.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  get tax(): number {
    return Math.round(this.subtotal * 0.05);
  }

  get grandTotal(): number {
    return this.subtotal + this.tax;
  }

  placeOrder() {
    if (!this.cart.length) {
      alert('Please add items to the order.');
      return;
    }

    if (this.orderType === 'Dine-in' && !this.tableNumber.trim()) {
      alert('Please enter table number.');
      return;
    }

    alert(`Order created!\nType: ${this.orderType}\nTotal: ₹${this.grandTotal}`);

    this.cart = [];
    this.customerName = '';
    this.customerPhone = '';
    this.tableNumber = '';
  }
}
