import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Category {
  id: number;
  name: string;
  description: string;
  itemCount: number;
  status: 'Active' | 'Inactive';
}

@Component({
  imports: [FormsModule],
  selector: 'app-categories',
  styleUrl: './categories.scss',
  templateUrl: './categories.html',
})
export class Categories {
  searchText = '';
  showModal = false;
  isEditing = false;

  categoryForm: Category = {
    id: 0,
    name: '',
    description: '',
    itemCount: 0,
    status: 'Active',
  };

  categories: Category[] = [
    {
      id: 1,
      name: 'Starters',
      description: 'Appetizers and snacks',
      itemCount: 12,
      status: 'Active',
    },
    {
      id: 2,
      name: 'Main Course',
      description: 'Main meals and dishes',
      itemCount: 18,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Beverages',
      description: 'Drinks and refreshments',
      itemCount: 10,
      status: 'Active',
    },
    {
      id: 4,
      name: 'Desserts',
      description: 'Sweet dishes and desserts',
      itemCount: 8,
      status: 'Active',
    },
    {
      id: 5,
      name: 'Fast Food',
      description: 'Quick bites and snacks',
      itemCount: 14,
      status: 'Active',
    },
    { id: 6, name: 'Breakfast', description: 'Morning meals', itemCount: 7, status: 'Inactive' },
  ];

  get filteredCategories() {
    return this.categories.filter((category) =>
      category.name.toLowerCase().includes(this.searchText.toLowerCase()),
    );
  }

  openAddModal() {
    this.isEditing = false;
    this.categoryForm = {
      id: 0,
      name: '',
      description: '',
      itemCount: 0,
      status: 'Active',
    };
    this.showModal = true;
  }

  openEditModal(category: Category) {
    this.isEditing = true;
    this.categoryForm = { ...category };
    this.showModal = true;
  }

  saveCategory() {
    if (!this.categoryForm.name.trim()) {
      alert('Please enter category name.');
      return;
    }

    if (this.isEditing) {
      this.categories = this.categories.map((category) =>
        category.id === this.categoryForm.id ? { ...this.categoryForm } : category,
      );
    } else {
      this.categories.unshift({
        ...this.categoryForm,
        id: Date.now(),
        itemCount: 0,
      });
    }

    this.showModal = false;
  }

  toggleStatus(category: Category) {
    category.status = category.status === 'Active' ? 'Inactive' : 'Active';
  }

  deleteCategory(category: Category) {
    if (category.itemCount > 0) {
      alert('This category contains items. Remove or move them before deleting.');
      return;
    }

    if (confirm(`Delete ${category.name} category?`)) {
      this.categories = this.categories.filter((c) => c.id !== category.id);
    }
  }
}
