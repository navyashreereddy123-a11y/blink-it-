import { createContext, useContext, useState, ReactNode } from 'react';

export interface UserProfile {
  name: string;
  phone: string;
  email?: string;
}

export interface Address {
  id: string;
  type: 'Home' | 'Work' | 'Other';
  houseNo: string;
  area: string;
  city: string;
  isDefault: boolean;
}

interface UserContextType {
  isLoggedIn: boolean;
  user: UserProfile | null;
  addresses: Address[];
  currentAddress: Address | null;
  login: (phone: string) => void;
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  setAddress: (id: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const MOCK_ADDRESSES: Address[] = [
  {
    id: '1',
    type: 'Home',
    houseNo: '123, Green Park',
    area: 'New Delhi',
    city: 'New Delhi',
    isDefault: true
  },
  {
    id: '2',
    type: 'Work',
    houseNo: 'Office 404, Tech Hub',
    area: 'Gurgaon',
    city: 'Gurgaon',
    isDefault: false
  }
];

export function UserProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [addresses, setAddresses] = useState<Address[]>(MOCK_ADDRESSES);
  const [currentAddressId, setCurrentAddressId] = useState<string>('1');

  const login = (phone: string) => {
    setIsLoggedIn(true);
    setUser({
      name: 'Guest User',
      phone: phone
    });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const addAddress = (newAddress: Omit<Address, 'id'>) => {
    const address = {
      ...newAddress,
      id: Math.random().toString(36).substr(2, 9)
    };
    setAddresses(prev => [...prev, address]);
  };

  const setAddress = (id: string) => {
    setCurrentAddressId(id);
  };

  const currentAddress = addresses.find(a => a.id === currentAddressId) || addresses[0];

  return (
    <UserContext.Provider value={{
      isLoggedIn,
      user,
      addresses,
      currentAddress,
      login,
      logout,
      addAddress,
      setAddress
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
