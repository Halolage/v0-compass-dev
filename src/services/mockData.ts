
export const generateBusData = () => {
  return {
    activeRoutes: Math.floor(Math.random() * 50) + 20,
    totalPassengers: Math.floor(Math.random() * 50000) + 10000,
    onTimePerformance: (Math.random() * 20 + 80).toFixed(1),
    fuelEfficiency: (Math.random() * 5 + 10).toFixed(2),
  };
};

export const generateBusRoutes = () => {
  const routes = [];
  for (let i = 1; i <= 5; i++) {
    routes.push({
      id: i,
      routeNumber: `R${i < 10 ? '0' : ''}${i}`,
      onTimePercentage: Math.floor(Math.random() * 30 + 70),
      averageSpeed: Math.floor(Math.random() * 30 + 20),
      passengerCount: Math.floor(Math.random() * 100) + 10,
      fuelEfficiency: (Math.random() * 5 + 8).toFixed(1),
      nextStop: ['Central Station', 'Market Square', 'University', 'Downtown', 'Airport'][Math.floor(Math.random() * 5)],
      status: ['on-time', 'delayed', 'ahead'][Math.floor(Math.random() * 3)] as 'on-time' | 'delayed' | 'ahead'
    });
  }
  return routes;
};

export const generatePassengerData = () => {
  const times = Array.from({ length: 24 }, (_, i) => i);
  const weekdayPassengers = times.map(hour => ({
    x: hour,
    y: hour < 6 ? Math.floor(Math.random() * 50) : 
       hour < 10 ? Math.floor(Math.random() * 300) + 100 : 
       hour < 16 ? Math.floor(Math.random() * 200) + 50 : 
       hour < 19 ? Math.floor(Math.random() * 300) + 100 : 
       Math.floor(Math.random() * 150) + 20
  }));
  
  const weekendPassengers = times.map(hour => ({
    x: hour,
    y: hour < 8 ? Math.floor(Math.random() * 30) : 
       hour < 12 ? Math.floor(Math.random() * 150) + 50 : 
       hour < 20 ? Math.floor(Math.random() * 200) + 100 : 
       Math.floor(Math.random() * 100) + 10
  }));
  
  return {
    weekdayPassengers,
    weekendPassengers
  };
};

export const generateRoutePerformanceData = () => {
  const routes = ['R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07', 'R08'];
  
  return routes.map(route => ({
    route,
    onTime: Math.floor(Math.random() * 30) + 70,
    delayed: Math.floor(Math.random() * 20),
    canceled: Math.floor(Math.random() * 5)
  }));
};

export const generateFuelData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const consumption = months.map(month => ({
    month,
    consumption: Math.floor(Math.random() * 2000) + 3000
  }));
  
  const efficiency = months.map(month => ({
    month,
    efficiency: (Math.random() * 2 + 8).toFixed(2)
  }));
  
  return {
    consumption,
    efficiency
  };
};
