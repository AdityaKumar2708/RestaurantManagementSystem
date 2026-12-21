import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  type: 'Veg' | 'Non-Veg';
  preparationTime: number;
  available: boolean;
  description: string;
}

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './items.html',
  styleUrl: './items.scss',
})
export class Items {
  searchText = '';
  selectedCategory = 'All';
  selectedType = 'All';
  showAddModal = false;
  imagePreview: string | null = null;
  selectedImage: File | null = null;

  newItem: MenuItem = this.emptyItem();

  categories = ['All', 'Starters', 'Main Course', 'Breads', 'Rice', 'Beverages', 'Desserts'];

  items: MenuItem[] = [
    {
      id: 1,
      name: 'Paneer Butter Masala',
      category: 'Main Course',
      price: 280,
      type: 'Veg',
      preparationTime: 20,
      available: true,
      description: 'Rich and creamy paneer curry',
    },
    {
      id: 2,
      name: 'Chicken Tikka',
      category: 'Starters',
      price: 320,
      type: 'Non-Veg',
      preparationTime: 25,
      available: true,
      description: 'Grilled chicken with spices',
    },
    {
      id: 3,
      name: 'Butter Naan',
      category: 'Breads',
      price: 60,
      type: 'Veg',
      preparationTime: 8,
      available: true,
      description: 'Soft butter naan',
    },
    {
      id: 4,
      name: 'Veg Biryani',
      category: 'Rice',
      price: 220,
      type: 'Veg',
      preparationTime: 25,
      available: true,
      description: 'Aromatic vegetable biryani',
    },
    {
      id: 5,
      name: 'Chicken Biryani',
      category: 'Rice',
      price: 300,
      type: 'Non-Veg',
      preparationTime: 30,
      available: true,
      description: 'Traditional chicken biryani',
    },
    {
      id: 6,
      name: 'Cold Coffee',
      category: 'Beverages',
      price: 140,
      type: 'Veg',
      preparationTime: 5,
      available: true,
      description: 'Chilled creamy coffee',
    },
    {
      id: 7,
      name: 'Gulab Jamun',
      category: 'Desserts',
      price: 100,
      type: 'Veg',
      preparationTime: 5,
      available: true,
      description: 'Sweet and soft gulab jamun',
    },
    {
      id: 8,
      name: 'Spring Rolls',
      category: 'Starters',
      price: 180,
      type: 'Veg',
      preparationTime: 15,
      available: false,
      description: 'Crispy vegetable spring rolls',
    },
  ];

  get filteredItems(): MenuItem[] {
    return this.items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        item.category.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'All' || item.category === this.selectedCategory;

      const matchesType = this.selectedType === 'All' || item.type === this.selectedType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }

  get totalItems(): number {
    return this.items.length;
  }

  get availableItems(): number {
    return this.items.filter((item) => item.available).length;
  }

  get vegItems(): number {
    return this.items.filter((item) => item.type === 'Veg').length;
  }

  get nonVegItems(): number {
    return this.items.filter((item) => item.type === 'Non-Veg').length;
  }

  openAddModal(): void {
    this.newItem = this.emptyItem();
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  addItem(): void {
    if (!this.newItem.name.trim() || this.newItem.price <= 0) {
      return;
    }

    this.items.unshift({
      ...this.newItem,
      id: Date.now(),
      name: this.newItem.name.trim(),
      available: true,
    });

    this.closeAddModal();
  }

  toggleAvailability(item: MenuItem): void {
    item.available = !item.available;
  }

  private emptyItem(): MenuItem {
    return {
      id: 0,
      name: '',
      category: 'Starters',
      price: 0,
      type: 'Veg',
      preparationTime: 15,
      available: true,
      description: '',
    };
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      this.selectedImage = file;
      this.imagePreview = URL.createObjectURL(file);
    }
  }

  removeImage() {
    this.selectedImage = null;
    this.imagePreview = null;
  }
}
