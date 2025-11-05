import { createSlice } from '@reduxjs/toolkit';

// Mock data for bookings
const initialBookings = [
  {
    id: '1',
    vehicleId: '2',
    vehicleName: 'Honda CR-V',
    vehicleImage: 'https://via.placeholder.com/300',
    startDate: '2023-06-15',
    endDate: '2023-06-20',
    totalDays: 5,
    totalPrice: 325,
    status: 'active',
    paymentMethod: 'PayPal',
    paymentStatus: 'paid'
  },
  {
    id: '2',
    vehicleId: '1',
    vehicleName: 'Toyota Camry',
    vehicleImage: 'https://via.placeholder.com/300',
    startDate: '2023-05-10',
    endDate: '2023-05-15',
    totalDays: 5,
    totalPrice: 250,
    status: 'completed',
    paymentMethod: 'MTN MoMo',
    paymentStatus: 'paid'
  }
];

const initialState = {
  bookings: initialBookings,
  currentBooking: null,
  loading: false,
  error: null,
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    fetchBookingsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchBookingsSuccess: (state, action) => {
      state.loading = false;
      state.bookings = action.payload;
    },
    fetchBookingsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setCurrentBooking: (state, action) => {
      state.currentBooking = action.payload;
    },
    addBooking: (state, action) => {
      state.bookings.unshift(action.payload);
    },
    updateBookingStatus: (state, action) => {
      const { id, status } = action.payload;
      const booking = state.bookings.find(booking => booking.id === id);
      if (booking) {
        booking.status = status;
      }
    }
  },
});

export const { 
  fetchBookingsStart, 
  fetchBookingsSuccess, 
  fetchBookingsFailure,
  setCurrentBooking,
  addBooking,
  updateBookingStatus
} = bookingsSlice.actions;

export default bookingsSlice.reducer;