import { useState } from "react";
import axios from "axios";

function AddCar() {
  const [car, setCar] = useState({
    plateNumber: "",
    carType: "",
    ownerName: "",
    phone: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/car",
        car
      );

      alert(res.data.message);

      setCar({
        plateNumber: "",
        carType: "",
        ownerName: "",
        phone: "",
      });
    } catch (err) {
      alert("Failed to add car");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Add Car
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Plate Number"
            value={car.plateNumber}
            onChange={(e) =>
              setCar({ ...car, plateNumber: e.target.value })
            }
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Car Type"
            value={car.carType}
            onChange={(e) =>
              setCar({ ...car, carType: e.target.value })
            }
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Owner Name"
            value={car.ownerName}
            onChange={(e) =>
              setCar({ ...car, ownerName: e.target.value })
            }
            className="w-full border p-3 rounded"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={car.phone}
            onChange={(e) =>
              setCar({ ...car, phone: e.target.value })
            }
            className="w-full border p-3 rounded"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
          >
            Add Car
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddCar;