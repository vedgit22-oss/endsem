useEffect(() => {
  fetchISS();

  const interval = setInterval(() => {
    fetchISS();
  }, 15000);

  return () => clearInterval(interval);
}, []);

const distance = haversine(
  prevLat,
  prevLon,
  newLat,
  newLon
);

const speed = (distance / 15) * 3600;