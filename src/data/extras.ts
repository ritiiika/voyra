import { OptionalExtra } from '../types/voyra';

export const OPTIONAL_EXTRAS: OptionalExtra[] = [
  {
    id: 'extra-breakfast',
    name: 'Artisanal Morning Breakfast',
    description: 'Regional & continental breakfast served in the dining pavilion or courtyard.',
    price: 550,
    pricingUnit: 'per_guest_per_night',
    category: 'Dining',
  },
  {
    id: 'extra-transfer',
    name: 'Private Airport / Station Transfer',
    description: 'Dedicated chauffeur-driven sedan for arrival pick-up with flight or train tracking.',
    price: 1650,
    pricingUnit: 'per_stay',
    category: 'Transfer',
  },
  {
    id: 'extra-bed',
    name: 'Rollaway Extra Bed & Linen Set',
    description: 'Full-size single rollaway bed with cotton percale bedding and extra bath towels.',
    price: 1200,
    pricingUnit: 'per_night',
    category: 'Comfort',
  },
  {
    id: 'extra-dinner',
    name: 'Chef’s Regional Tasting Meal',
    description: 'Curated three-course local dinner featuring seasonal, locally sourced ingredients.',
    price: 1400,
    pricingUnit: 'per_guest_per_night',
    category: 'Dining',
  },
];
