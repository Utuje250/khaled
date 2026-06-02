import { useEffect, useState } from "react";
import axios from "axios";

function CarList() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/car")
      .then(res => setCars(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Cars</h2>
      <ul>
        {cars.map(car => (
          <li key={car.plakeno}>
            {car.plakeno} - {car.cartype} - {car.drivername} - {car.phone} - {car.carsize }
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CarList;
