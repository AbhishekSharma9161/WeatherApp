import { useState, useEffect, useRef } from 'react';
import { Search, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface City {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

interface CityAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  onSelect: (city: City) => void;
  loading: boolean;
  onSubmit: () => void;
}

// Popular cities with coordinates for real weather data
const popularCities: City[] = [
  // USA Cities
  { name: 'New York', country: 'US', state: 'New York', lat: 40.7128, lon: -74.0060 },
  { name: 'Los Angeles', country: 'US', state: 'California', lat: 34.0522, lon: -118.2437 },
  { name: 'Chicago', country: 'US', state: 'Illinois', lat: 41.8781, lon: -87.6298 },
  { name: 'Houston', country: 'US', state: 'Texas', lat: 29.7604, lon: -95.3698 },
  { name: 'Phoenix', country: 'US', state: 'Arizona', lat: 33.4484, lon: -112.0740 },
  { name: 'Philadelphia', country: 'US', state: 'Pennsylvania', lat: 39.9526, lon: -75.1652 },
  { name: 'San Antonio', country: 'US', state: 'Texas', lat: 29.4241, lon: -98.4936 },
  { name: 'San Diego', country: 'US', state: 'California', lat: 32.7157, lon: -117.1611 },
  { name: 'Dallas', country: 'US', state: 'Texas', lat: 32.7767, lon: -96.7970 },
  { name: 'San Jose', country: 'US', state: 'California', lat: 37.3382, lon: -121.8863 },
  { name: 'Austin', country: 'US', state: 'Texas', lat: 30.2672, lon: -97.7431 },
  { name: 'Jacksonville', country: 'US', state: 'Florida', lat: 30.3322, lon: -81.6557 },
  { name: 'San Francisco', country: 'US', state: 'California', lat: 37.7749, lon: -122.4194 },
  { name: 'Columbus', country: 'US', state: 'Ohio', lat: 39.9612, lon: -82.9988 },
  { name: 'Charlotte', country: 'US', state: 'North Carolina', lat: 35.2271, lon: -80.8431 },
  { name: 'Indianapolis', country: 'US', state: 'Indiana', lat: 39.7684, lon: -86.1581 },
  { name: 'Seattle', country: 'US', state: 'Washington', lat: 47.6062, lon: -122.3321 },
  { name: 'Denver', country: 'US', state: 'Colorado', lat: 39.7392, lon: -104.9903 },
  { name: 'Boston', country: 'US', state: 'Massachusetts', lat: 42.3601, lon: -71.0589 },
  { name: 'Nashville', country: 'US', state: 'Tennessee', lat: 36.1627, lon: -86.7816 },
  { name: 'Detroit', country: 'US', state: 'Michigan', lat: 42.3314, lon: -83.0458 },
  { name: 'Portland', country: 'US', state: 'Oregon', lat: 45.5152, lon: -122.6784 },
  { name: 'Las Vegas', country: 'US', state: 'Nevada', lat: 36.1699, lon: -115.1398 },
  { name: 'Miami', country: 'US', state: 'Florida', lat: 25.7617, lon: -80.1918 },
  { name: 'Atlanta', country: 'US', state: 'Georgia', lat: 33.7490, lon: -84.3880 },

  // India Cities
  { name: 'Delhi', country: 'IN', state: 'Delhi', lat: 28.6139, lon: 77.2090 },
  { name: 'Mumbai', country: 'IN', state: 'Maharashtra', lat: 19.0760, lon: 72.8777 },
  { name: 'Bangalore', country: 'IN', state: 'Karnataka', lat: 12.9716, lon: 77.5946 },
  { name: 'Hyderabad', country: 'IN', state: 'Telangana', lat: 17.3850, lon: 78.4867 },
  { name: 'Ahmedabad', country: 'IN', state: 'Gujarat', lat: 23.0225, lon: 72.5714 },
  { name: 'Chennai', country: 'IN', state: 'Tamil Nadu', lat: 13.0827, lon: 80.2707 },
  { name: 'Kolkata', country: 'IN', state: 'West Bengal', lat: 22.5726, lon: 88.3639 },
  { name: 'Surat', country: 'IN', state: 'Gujarat', lat: 21.1702, lon: 72.8311 },
  { name: 'Pune', country: 'IN', state: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
  { name: 'Jaipur', country: 'IN', state: 'Rajasthan', lat: 26.9124, lon: 75.7873 },
  { name: 'Lucknow', country: 'IN', state: 'Uttar Pradesh', lat: 26.8467, lon: 80.9462 },
  { name: 'Kanpur', country: 'IN', state: 'Uttar Pradesh', lat: 26.4499, lon: 80.3319 },
  { name: 'Nagpur', country: 'IN', state: 'Maharashtra', lat: 21.1458, lon: 79.0882 },
  { name: 'Indore', country: 'IN', state: 'Madhya Pradesh', lat: 22.7196, lon: 75.8577 },
  { name: 'Thane', country: 'IN', state: 'Maharashtra', lat: 19.2183, lon: 72.9781 },
  { name: 'Bhopal', country: 'IN', state: 'Madhya Pradesh', lat: 23.2599, lon: 77.4126 },
  { name: 'Visakhapatnam', country: 'IN', state: 'Andhra Pradesh', lat: 17.6868, lon: 83.2185 },
  { name: 'Pimpri-Chinchwad', country: 'IN', state: 'Maharashtra', lat: 18.6298, lon: 73.7997 },
  { name: 'Patna', country: 'IN', state: 'Bihar', lat: 25.5941, lon: 85.1376 },
  { name: 'Vadodara', country: 'IN', state: 'Gujarat', lat: 22.3072, lon: 73.1812 },
  { name: 'Ghaziabad', country: 'IN', state: 'Uttar Pradesh', lat: 28.6692, lon: 77.4538 },
  { name: 'Ludhiana', country: 'IN', state: 'Punjab', lat: 30.9010, lon: 75.8573 },
  { name: 'Agra', country: 'IN', state: 'Uttar Pradesh', lat: 27.1767, lon: 78.0081 },
  { name: 'Nashik', country: 'IN', state: 'Maharashtra', lat: 19.9975, lon: 73.7898 },
  { name: 'Faridabad', country: 'IN', state: 'Haryana', lat: 28.4089, lon: 77.3178 },
  { name: 'Meerut', country: 'IN', state: 'Uttar Pradesh', lat: 28.9845, lon: 77.7064 },
  { name: 'Rajkot', country: 'IN', state: 'Gujarat', lat: 22.3039, lon: 70.8022 },
  { name: 'Kalyan-Dombivli', country: 'IN', state: 'Maharashtra', lat: 19.2403, lon: 73.1305 },
  { name: 'Vasai-Virar', country: 'IN', state: 'Maharashtra', lat: 19.4911, lon: 72.8054 },
  { name: 'Varanasi', country: 'IN', state: 'Uttar Pradesh', lat: 25.3176, lon: 82.9739 },

  // International Cities
  { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
  { name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093 },
  { name: 'Berlin', country: 'DE', lat: 52.5200, lon: 13.4050 },
  { name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708 },
  { name: 'Singapore', country: 'SG', lat: 1.3521, lon: 103.8198 },
  { name: 'Toronto', country: 'CA', lat: 43.6532, lon: -79.3832 },
  { name: 'Moscow', country: 'RU', lat: 55.7558, lon: 37.6176 },
  { name: 'Beijing', country: 'CN', lat: 39.9042, lon: 116.4074 },
  { name: 'Madrid', country: 'ES', lat: 40.4168, lon: -3.7038 },
  { name: 'Rome', country: 'IT', lat: 41.9028, lon: 12.4964 },
  { name: 'Istanbul', country: 'TR', lat: 41.0082, lon: 28.9784 },
  { name: 'Bangkok', country: 'TH', lat: 13.7563, lon: 100.5018 },
  { name: 'Cairo', country: 'EG', lat: 30.0444, lon: 31.2357 },
  { name: 'São Paulo', country: 'BR', lat: -23.5505, lon: -46.6333 },
];

export function CityAutocomplete({ value, onChange, onSelect, loading, onSubmit }: CityAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filteredCities, setFilteredCities] = useState<City[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value.length > 0) {
      const filtered = popularCities.filter(city =>
        city.name.toLowerCase().includes(value.toLowerCase()) ||
        city.country.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      setFilteredCities(filtered);
      setIsOpen(filtered.length > 0);
    } else {
      setFilteredCities([]);
      setIsOpen(false);
    }
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCitySelect = (city: City) => {
    onChange(city.name);
    onSelect(city);
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    onSubmit();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Enter city name..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => value && setIsOpen(filteredCities.length > 0)}
            className="pl-10 h-12 text-lg"
            autoComplete="off"
          />
        </div>
        <Button 
          type="submit" 
          disabled={loading || !value.trim()}
          className="h-12 px-8 bg-blue-500 hover:bg-blue-600"
        >
          {loading ? 'Searching...' : 'Search'}
        </Button>
      </form>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
          {filteredCities.map((city, index) => (
            <button
              key={`${city.name}-${city.country}`}
              type="button"
              onClick={() => handleCitySelect(city)}
              className={cn(
                "w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3",
                "transition-colors duration-150",
                index === 0 && "rounded-t-lg",
                index === filteredCities.length - 1 && "rounded-b-lg"
              )}
            >
              <MapPin className="h-4 w-4 text-gray-400" />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {city.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {city.state ? `${city.state}, ${city.country}` : city.country}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
