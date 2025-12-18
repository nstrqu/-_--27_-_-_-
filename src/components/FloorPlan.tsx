import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Table {
  id: string;
  table_number: string;
  seats: number;
  zone: string;
  position_x: number;
  position_y: number;
}

interface Booking {
  id: string;
  table_id: string;
  booking_date: string;
  booking_time: string;
  duration_hours: number;
  status: string;
}

interface FloorPlanProps {
  restaurantId: string;
  selectedDate: string;
  selectedTime: string;
  onTableSelect: (table: any) => void;
  selectedTableId?: string;
}

export function FloorPlan({
  restaurantId,
  selectedDate,
  selectedTime,
  onTableSelect,
  selectedTableId,
}: FloorPlanProps) {
  const [tables, setTables] = useState<Table[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [hoveredTableId, setHoveredTableId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTables();
  }, [restaurantId]);

  useEffect(() => {
    if (selectedDate) {
      loadBookings(selectedDate);
    }
  }, [selectedDate]);

  const loadTables = async () => {
    try {
      const { data, error } = await supabase
        .from('tables')
        .select('*')
        .eq('restaurant_id', restaurantId)
        .order('table_number');

      if (error) throw error;
      setTables(data || []);
    } catch (error) {
      console.error('Error loading tables:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadBookings = async (date: string) => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('booking_date', date)
        .in('status', ['pending', 'confirmed']);

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  const getTableStatus = (tableId: string) => {
    const tableBookings = bookings.filter(b => b.table_id === tableId);

    if (tableBookings.length === 0) return 'available';

    if (selectedTime) {
      const [selectedHour, selectedMin] = selectedTime.split(':').map(Number);
      const selectedTimeInMinutes = selectedHour * 60 + selectedMin;

      for (const booking of tableBookings) {
        const [startHour, startMin] = booking.booking_time.split(':').map(Number);
        const startTimeInMinutes = startHour * 60 + startMin;
        const endTimeInMinutes = startTimeInMinutes + (booking.duration_hours * 60);

        if (selectedTimeInMinutes >= startTimeInMinutes && selectedTimeInMinutes < endTimeInMinutes) {
          return 'occupied';
        }
      }

      return 'available';
    }

    return 'booked';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return { bg: '#10b981', border: '#059669', text: 'Вільний' };
      case 'booked':
        return { bg: '#eab308', border: '#ca8a04', text: 'Заброньований' };
      case 'occupied':
        return { bg: '#ef4444', border: '#dc2626', text: 'Зайнятий' };
      default:
        return { bg: '#10b981', border: '#059669', text: 'Вільний' };
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-600 font-light">Завантаження плану залу...</div>
      </div>
    );
  }

  if (tables.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
        <div className="text-gray-600 font-light">План залу недоступний</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-light text-gray-800">Основна зала</h2>
        <p className="text-sm text-gray-600 font-light mt-1">Головний зал ресторану</p>
      </div>

      <div className="flex gap-6 text-sm bg-amber-50 p-4 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded" style={{ backgroundColor: '#10b981' }}></div>
          <span className="font-light">Вільний</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded" style={{ backgroundColor: '#eab308' }}></div>
          <span className="font-light">Заброньований</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded" style={{ backgroundColor: '#ef4444' }}></div>
          <span className="font-light">Зайнятий</span>
        </div>
      </div>

      <div
        className="bg-gray-50 rounded-lg p-8 border border-gray-200 overflow-auto"
        style={{
          minHeight: '500px',
          position: 'relative',
        }}
      >
        <svg
          viewBox="0 0 700 600"
          className="w-full h-full"
          style={{ minWidth: '100%', minHeight: '500px' }}
        >
          {tables.map((table) => {
            const status = getTableStatus(table.id);
            const colors = getStatusColor(status);
            const isSelected = selectedTableId === table.id;
            const isHovered = hoveredTableId === table.id;

            return (
              <g key={table.id}>
                <g
                  onClick={() => status === 'available' && onTableSelect({
                    id: table.id,
                    table_number: parseInt(table.table_number),
                    capacity: table.seats,
                    position_x: table.position_x,
                    position_y: table.position_y,
                    width: 80,
                    height: 60,
                    features: [table.zone],
                  })}
                  onMouseEnter={() => setHoveredTableId(table.id)}
                  onMouseLeave={() => setHoveredTableId(null)}
                  style={{
                    cursor: status === 'available' ? 'pointer' : 'not-allowed',
                    opacity: status === 'available' ? 1 : 0.7,
                  }}
                >
                  <rect
                    x={table.position_x}
                    y={table.position_y}
                    width={80}
                    height={60}
                    fill={colors.bg}
                    stroke={colors.border}
                    strokeWidth={isSelected ? 4 : isHovered && status === 'available' ? 2 : 2}
                    rx="8"
                    style={{
                      filter: isSelected ? 'drop-shadow(0 0 8px rgba(0,0,0,0.3))' : 'none',
                      transition: 'all 200ms ease',
                    }}
                  />

                  <text
                    x={table.position_x + 40}
                    y={table.position_y + 26}
                    textAnchor="middle"
                    fill="white"
                    fontSize="14"
                    fontWeight="600"
                    style={{ pointerEvents: 'none' }}
                  >
                    {table.table_number}
                  </text>

                  <text
                    x={table.position_x + 40}
                    y={table.position_y + 42}
                    textAnchor="middle"
                    fill="white"
                    fontSize="11"
                    style={{ pointerEvents: 'none' }}
                  >
                    {table.seats} м.
                  </text>

                  {isHovered && status === 'available' && (
                    <rect
                      x={table.position_x - 4}
                      y={table.position_y - 4}
                      width={88}
                      height={68}
                      fill="none"
                      stroke={colors.border}
                      strokeWidth="3"
                      rx="12"
                      strokeDasharray="5,5"
                      opacity="0.5"
                      style={{ pointerEvents: 'none' }}
                    />
                  )}

                  {isSelected && (
                    <circle
                      cx={table.position_x + 88}
                      cy={table.position_y - 8}
                      r="8"
                      fill="#10b981"
                    />
                  )}
                </g>

                {table.zone && isHovered && (
                  <title style={{ pointerEvents: 'none' }}>
                    {table.zone}
                  </title>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {selectedTableId && tables.find(t => t.id === selectedTableId) && (
        <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-light text-gray-800">
                Столик {tables.find(t => t.id === selectedTableId)?.table_number}
              </h3>
              <p className="text-sm text-gray-600 font-light mt-1">
                Місця: {tables.find(t => t.id === selectedTableId)?.seats}
                {tables.find(t => t.id === selectedTableId)?.zone && (
                  <>
                    {' • '}
                    {tables.find(t => t.id === selectedTableId)?.zone}
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}