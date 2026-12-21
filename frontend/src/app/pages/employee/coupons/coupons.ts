import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FoodItem {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  selected: boolean;
}

interface Discount {
  id: number;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  startDate: string;
  expiryDate: string;
  status: 'Active' | 'Inactive';
  itemIds: number[];
}

interface Coupon {
  id: number;
  code: string;
  description: string;
  percentage: number;
  offerType: string;
  target: string;
  minimumOrder: number;
  usageLimit: number;
  startDate: string;
  endDate: string;
  status: string;
}

@Component({
  selector: 'app-coupons',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './coupons.html',
  styleUrl: './coupons.scss',
})
export class Coupons {
  activeTab: 'discounts' | 'coupons' = 'discounts';

  showDiscountModal = false;
  showCouponModal = false;
  showItemModal = false;

  selectedDiscountId: number | null = null;
  searchText = '';

  discountForm = {
    name: '',
    type: 'percentage' as 'percentage' | 'fixed',
    value: 10,
    startDate: '',
    expiryDate: '',
    status: 'Active' as 'Active' | 'Inactive',
  };

  couponForm = {
    code: '',
    percentage: 10,
    description: '',
    offerType: 'Full Order',
    target: 'All Orders',
    minimumOrder: 0,
    usageLimit: 100,
    startDate: '',
    endDate: '',
    status: 'Active',
  };

  foodItems: FoodItem[] = [
    {
      id: 1,
      name: 'Paneer Butter Masala',
      category: 'Main Course',
      price: 280,
      image: 'https://placehold.co/100x100/f6e1d3/9b563e?text=Paneer',
      selected: false,
    },
    {
      id: 2,
      name: 'Veg Manchurian',
      category: 'Starters',
      price: 180,
      image: 'https://placehold.co/100x100/f6e1d3/9b563e?text=Manchurian',
      selected: false,
    },
    {
      id: 3,
      name: 'Masala Dosa',
      category: 'Breakfast',
      price: 120,
      image: 'https://placehold.co/100x100/f6e1d3/9b563e?text=Dosa',
      selected: false,
    },
    {
      id: 4,
      name: 'Chicken Biryani',
      category: 'Main Course',
      price: 320,
      image: 'https://placehold.co/100x100/f6e1d3/9b563e?text=Biryani',
      selected: false,
    },
    {
      id: 5,
      name: 'French Fries',
      category: 'Snacks',
      price: 150,
      image: 'https://placehold.co/100x100/f6e1d3/9b563e?text=Fries',
      selected: false,
    },
    {
      id: 6,
      name: 'Cold Coffee',
      category: 'Beverages',
      price: 140,
      image: 'https://placehold.co/100x100/f6e1d3/9b563e?text=Coffee',
      selected: false,
    },
  ];

  discounts: Discount[] = [
    {
      id: 1,
      name: 'Lunch Special',
      type: 'percentage',
      value: 15,
      startDate: '2026-12-01',
      expiryDate: '2027-01-01',
      status: 'Active',
      itemIds: [1, 2],
    },
    {
      id: 2,
      name: 'Flat ₹50 Off',
      type: 'fixed',
      value: 50,
      startDate: '2026-12-01',
      expiryDate: '2027-01-01',
      status: 'Active',
      itemIds: [3, 5],
    },
  ];

  coupons: Coupon[] = [
    {
      id: 1,
      code: 'WELCOME20',
      description: 'Welcome offer for new customers',
      percentage: 20,
      offerType: 'Full Order',
      target: 'All Orders',
      minimumOrder: 299,
      usageLimit: 100,
      startDate: '2026-12-01',
      endDate: '2027-01-01',
      status: 'Active',
    },
    {
      id: 2,
      code: 'FOOD10',
      description: 'Special food discount',
      percentage: 10,
      offerType: 'Full Order',
      target: 'All Orders',
      minimumOrder: 199,
      usageLimit: 500,
      startDate: '2026-12-01',
      endDate: '2027-02-01',
      status: 'Active',
    },
  ];

  get filteredItems() {
    return this.foodItems.filter(
      (item) =>
        item.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        item.category.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }

  get selectedItems() {
    return this.foodItems.filter((item) => item.selected);
  }

  get selectedDiscount() {
    return this.discounts.find((discount) => discount.id === this.selectedDiscountId);
  }

  createDiscount() {
    this.discountForm = {
      name: '',
      type: 'percentage',
      value: 10,
      startDate: '',
      expiryDate: '',
      status: 'Active',
    };

    this.foodItems.forEach((item) => (item.selected = false));
    this.selectedDiscountId = null;
    this.showDiscountModal = true;
  }

  saveDiscount() {
    if (
      !this.discountForm.name.trim() ||
      this.discountForm.value <= 0 ||
      !this.discountForm.startDate ||
      !this.discountForm.expiryDate
    ) {
      alert('Please fill all required discount details.');
      return;
    }

    if (this.discountForm.expiryDate < this.discountForm.startDate) {
      alert('Expiry date must be after the start date.');
      return;
    }

    const selectedIds = this.selectedItems.map((item) => item.id);

    if (selectedIds.length === 0) {
      alert('Please select at least one food item.');
      return;
    }

    if (this.discountForm.type === 'percentage' && this.discountForm.value > 100) {
      alert('Percentage cannot exceed 100%.');
      return;
    }

    this.discounts.push({
      id: Date.now(),
      name: this.discountForm.name,
      type: this.discountForm.type,
      value: this.discountForm.value,
      startDate: this.discountForm.startDate,
      expiryDate: this.discountForm.expiryDate,
      status: this.discountForm.status,
      itemIds: selectedIds,
    });

    this.showDiscountModal = false;
  }

  openDiscountItems(discountId: number) {
    this.selectedDiscountId = discountId;

    const discount = this.discounts.find((d) => d.id === discountId);

    this.foodItems.forEach((item) => {
      item.selected = discount?.itemIds.includes(item.id) ?? false;
    });

    this.searchText = '';
    this.showItemModal = true;
  }

  saveDiscountItems() {
    const discount = this.discounts.find((d) => d.id === this.selectedDiscountId);

    if (!discount) return;

    discount.itemIds = this.selectedItems.map((item) => item.id);
    this.showItemModal = false;
  }

  toggleDiscountStatus(discount: Discount) {
    discount.status = discount.status === 'Active' ? 'Inactive' : 'Active';
  }

  createCoupon() {
    this.couponForm = {
      code: '',
      percentage: 10,
      description: '',
      offerType: 'Full Order',
      target: 'All Orders',
      minimumOrder: 0,
      usageLimit: 100,
      startDate: '',
      endDate: '',
      status: 'Active',
    };

    this.showCouponModal = true;
  }

  saveCoupon() {
    if (
      !this.couponForm.code.trim() ||
      !this.couponForm.description.trim() ||
      !this.couponForm.startDate ||
      !this.couponForm.endDate
    ) {
      alert('Please fill all required coupon details.');
      return;
    }

    if (this.couponForm.endDate < this.couponForm.startDate) {
      alert('End date must be after the start date.');
      return;
    }

    if (this.couponForm.percentage <= 0 || this.couponForm.percentage > 100) {
      alert('Discount must be between 1% and 100%.');
      return;
    }

    this.coupons.push({
      id: Date.now(),
      ...this.couponForm,
      code: this.couponForm.code.toUpperCase(),
    });

    this.showCouponModal = false;
  }

  toggleCouponStatus(coupon: Coupon) {
    coupon.status = coupon.status === 'Active' ? 'Inactive' : 'Active';
  }

  deleteCoupon(id: number) {
    this.coupons = this.coupons.filter((coupon) => coupon.id !== id);
  }

  deleteDiscount(id: number) {
    this.discounts = this.discounts.filter((discount) => discount.id !== id);
  }
}
