import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchToken = async () => {
  const res = await axios.post(`${API_URL}/api/token`);
  return res.data.access_token;
};

export const fetchShipmentByBookingId = async (bookingId, accessToken) => {
  const res = await axios.get(
    `${API_URL}/api/shipment/${bookingId}?access_token=${accessToken}`
  );
  return res.data;
};

export const fetchShipmentByTmsId = async (tmsId, accessToken) => {
  const res = await axios.get(
    `${API_URL}/api/shipment/tms/${tmsId}?access_token=${accessToken}`
  );
  return res.data;
};