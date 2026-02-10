export const calculatePrice = (basePrice, allSpots) => {
  if (!allSpots || allSpots.length === 0) return basePrice;

  // Count how many spots are occupied
  const occupiedCount = allSpots.filter(spot => spot.status === 'occupied').length;
  const totalSpots = allSpots.length;
  const occupancyRate = occupiedCount / totalSpots;

  // Simple Dynamic Pricing Logic
  // If more than 80% full, increase price by 50%
  if (occupancyRate > 0.8) {
    return (basePrice * 1.5).toFixed(2);
  }
  
  // If more than 50% full, increase by 20%
  if (occupancyRate > 0.5) {
    return (basePrice * 1.2).toFixed(2);
  }

  return basePrice.toFixed(2);
};