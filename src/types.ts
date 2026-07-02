export interface Motorcycle {
  id: string;
  name: string;
  category: string;
  style: 'Bobber' | 'Cafe Racer' | 'Cruiser';
  image: string;
  description: string;
  price: number;
  specifications: {
    torque: string;
    chassis: string;
    engine: string;
    power: string;
    topSpeed: string;
    weight: string;
  };
  highlights: string[];
}

export interface CustomBuild {
  id: string;
  baseBikeId: string;
  name: string;
  color: { name: string; hex: string; price: number };
  exhaust: { name: string; price: number; specChange: string };
  seat: { name: string; price: number; material: string };
  handlebar: { name: string; price: number };
  totalPrice: number;
  dateCreated: string;
}

export interface Appointment {
  id: string;
  bikeId: string;
  bikeName: string;
  date: string;
  time: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  status: 'Pendente' | 'Confirmada';
}

export interface CartItem {
  id: string; // can be custom build id or bike id
  name: string;
  details: string;
  price: number;
  image: string;
  quantity: number;
  type: 'bike' | 'custom_build';
}
