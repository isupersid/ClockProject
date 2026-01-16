/**
 * CitySelector component - modal for selecting cities to add
 */

import type { City } from '../types/City';
import { loadCities, filterCities } from '../services/cityService';

export class CitySelector {
  private container: HTMLElement;
  private searchInput: HTMLInputElement | null = null;
  private cityListElement: HTMLElement | null = null;
  private messageElement: HTMLElement | null = null;
  private allCities: City[] = [];
  private filteredCities: City[] = [];
  private selectedIndex: number = -1;
  private onCitySelected: (city: City) => void;

  constructor(onCitySelected: (city: City) => void) {
    this.onCitySelected = onCitySelected;
    this.container = this.createSelectorElement();
  }

  private createSelectorElement(): HTMLElement {
    const modal = document.createElement('div');
    modal.className = 'city-selector hidden';

    modal.innerHTML = `
      <div class="city-selector-backdrop" aria-hidden="true"></div>
      <div class="city-selector-content" role="dialog" aria-modal="true" aria-labelledby="city-selector-title">
        <div class="city-selector-header">
          <h2 id="city-selector-title">Add City</h2>
          <button class="city-selector-close" aria-label="Close city selector">×</button>
        </div>
        <input
          type="text"
          class="city-search-input"
          placeholder="Search cities..."
          autocomplete="off"
          aria-label="Search for cities"
          role="searchbox"
        />
        <div class="city-selector-message hidden" role="alert" aria-live="polite"></div>
        <div class="city-list" role="listbox" aria-label="City search results"></div>
      </div>
    `;

    // Get references
    this.searchInput = modal.querySelector('.city-search-input');
    this.cityListElement = modal.querySelector('.city-list');
    this.messageElement = modal.querySelector('.city-selector-message');

    // Set up event listeners
    const closeBtn = modal.querySelector('.city-selector-close');
    const backdrop = modal.querySelector('.city-selector-backdrop');

    closeBtn?.addEventListener('click', () => this.hide());
    backdrop?.addEventListener('click', () => this.hide());

    this.searchInput?.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement;
      this.handleSearch(target.value);
    });

    // Add keyboard navigation
    this.searchInput?.addEventListener('keydown', (e) => this.handleKeyDown(e));

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.container.classList.contains('hidden')) {
        this.hide();
      }
    });

    return modal;
  }

  async initialize(): Promise<void> {
    this.allCities = await loadCities();
    this.renderCityList(this.allCities);
  }

  private async handleSearch(searchTerm: string): Promise<void> {
    if (!searchTerm.trim()) {
      this.filteredCities = this.allCities;
      this.renderCityList(this.filteredCities);
      return;
    }

    this.filteredCities = await filterCities(searchTerm);
    this.renderCityList(this.filteredCities);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.selectedIndex = Math.min(this.selectedIndex + 1, this.filteredCities.length - 1);
        this.updateSelectedOption();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
        this.updateSelectedOption();
        break;
      case 'Enter':
        e.preventDefault();
        if (this.selectedIndex >= 0 && this.selectedIndex < this.filteredCities.length) {
          const selectedCity = this.filteredCities[this.selectedIndex];
          if (selectedCity) {
            this.onCitySelected(selectedCity);
            this.hide();
          }
        }
        break;
    }
  }

  private updateSelectedOption(): void {
    const options = this.cityListElement?.querySelectorAll('.city-option');
    options?.forEach((option, index) => {
      if (index === this.selectedIndex) {
        option.classList.add('city-option-selected');
        option.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        option.classList.remove('city-option-selected');
      }
    });
  }

  private renderCityList(cities: City[]): void {
    if (!this.cityListElement) return;

    this.cityListElement.innerHTML = '';
    this.selectedIndex = -1; // Reset selection

    if (cities.length === 0) {
      this.cityListElement.innerHTML = '<div class="city-option-empty">No cities found</div>';
      return;
    }

    cities.forEach((city, index) => {
      const option = document.createElement('div');
      option.className = 'city-option';
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', 'false');
      option.innerHTML = `
        <div class="city-option-name">${city.name}</div>
        <div class="city-option-country">${city.country}</div>
      `;

      option.addEventListener('click', () => {
        this.onCitySelected(city);
        this.hide();
      });

      option.addEventListener('mouseenter', () => {
        this.selectedIndex = index;
        this.updateSelectedOption();
      });

      this.cityListElement!.appendChild(option);
    });
  }

  async show(): Promise<void> {
    if (this.allCities.length === 0) {
      await this.initialize();
    }

    this.filteredCities = this.allCities;
    this.selectedIndex = -1;
    this.container.classList.remove('hidden');

    // Focus search input
    setTimeout(() => {
      this.searchInput?.focus();
    }, 100);
  }

  hide(): void {
    this.container.classList.add('hidden');

    // Clear search and message
    if (this.searchInput) {
      this.searchInput.value = '';
      this.renderCityList(this.allCities);
    }
    this.hideMessage();
  }

  showMessage(message: string, type: 'info' | 'error' = 'info'): void {
    if (!this.messageElement) return;

    this.messageElement.textContent = message;
    this.messageElement.className = `city-selector-message city-selector-message-${type}`;

    // Auto-hide after 3 seconds
    setTimeout(() => this.hideMessage(), 3000);
  }

  hideMessage(): void {
    if (!this.messageElement) return;
    this.messageElement.className = 'city-selector-message hidden';
  }

  getElement(): HTMLElement {
    return this.container;
  }
}
