import { createSlice } from '@reduxjs/toolkit';

// Mock data for vehicles
const initialVehicles = [
  {
    id: '1',
    name: 'Toyota Camry',
    type: 'Sedan',
    price: 50,
    image: 'https://via.placeholder.com/300',
    location: 'New York',
    rating: 4.5,
    available: true,
    description: 'Comfortable sedan with excellent fuel economy.',
    features: ['Air Conditioning', 'Bluetooth', 'Cruise Control', 'Backup Camera']
  },
  {
    id: '2',
    name: 'Honda CR-V',
    type: 'SUV',
    price: 65,
    image: 'https://via.placeholder.com/300',
    location: 'Los Angeles',
    rating: 4.7,
    available: true,
    description: 'Spacious SUV perfect for family trips.',
    features: ['Air Conditioning', 'Bluetooth', 'Navigation', '4WD']
  },
  {
    id: '3',
    name: 'Ford F-150',
    type: 'Truck',
    price: 80,
    image: 'https://via.placeholder.com/300',
    location: 'Chicago',
    rating: 4.3,
    available: false,
    description: 'Powerful truck with great towing capacity.',
    features: ['Air Conditioning', 'Bluetooth', 'Towing Package', 'Bed Liner']
  }
];

const initialState = {
  vehicles: initialVehicles,
  filteredVehicles: initialVehicles,
  selectedVehicle: null,
  loading: false,
  error: null,
};

const vehiclesSlice = createSlice({
  name: 'vehicles',
  initialState,
  reducers: {
    fetchVehiclesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchVehiclesSuccess: (state, action) => {
      state.loading = false;
      state.vehicles = action.payload;
      state.filteredVehicles = action.payload;
    },
    fetchVehiclesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectVehicle: (state, action) => {
      state.selectedVehicle = action.payload;
    },
    filterVehicles: (state, action) => {
      const { type, price, available, location } = action.payload;
      
      state.filteredVehicles = state.vehicles.filter(vehicle => {
        let match = true;
        
        if (type && vehicle.type !== type) match = false;
        if (price && vehicle.price > price) match = false;
        if (available !== undefined && vehicle.available !== available) match = false;
        if (location && vehicle.location !== location) match = false;
        
        return match;
      });
    },
    resetFilters: (state) => {
      state.filteredVehicles = state.vehicles;
    },
  },
});

export const { 
  fetchVehiclesStart, 
  fetchVehiclesSuccess, 
  fetchVehiclesFailure,
  selectVehicle,
  filterVehicles,
  resetFilters
} = vehiclesSlice.actions;

export default vehiclesSlice.reducer;