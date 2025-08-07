import { useState } from "react";
import {
  fetchToken,
  fetchShipmentByBookingId,
  fetchShipmentByTmsId,
} from "../api/api.js";

function ShipmentTracker() {
  const [searchType, setSearchType] = useState("booking");
  const [inputValue, setInputValue] = useState("");
  const [shipment, setShipment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [searchedValue, setSearchedValue] = useState("");

  const handleFetchShipment = async () => {
    setLoading(true);
    setSearched(true);
    setSearchedValue(inputValue);
    try {
      const accessToken = await fetchToken();
      let shipmentData;
      if (searchType === "booking") {
        shipmentData = await fetchShipmentByBookingId(inputValue, accessToken);
      } else {
        shipmentData = await fetchShipmentByTmsId(inputValue, accessToken);
      }
      setShipment(shipmentData);
    } catch (err) {
      setShipment(null);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-lg mb-6 shadow-lg">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            DSV Shipment Tracking
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional cargo tracking system for Booking ID and TMS ID
            monitoring
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8 mb-8">
          {/* Search Type Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">
              Search Method
            </label>
            <div className="flex bg-gray-100 rounded-lg p-1">
              {["booking", "tms"].map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setSearchType(type);
                    setInputValue("");
                    setShipment(null);
                    setSearched(false);
                  }}
                  className={`flex-1 py-3 px-4 text-sm font-semibold rounded-md transition-all duration-200 ${
                    searchType === type
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs">
                      {type === "booking" ? "📋" : "🏷️"}
                    </span>
                    <span>{type === "booking" ? "Booking ID" : "TMS ID"}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Search Input */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-800 mb-3 uppercase tracking-wide">
              {searchType === "booking" ? "Booking ID" : "TMS ID"}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <input
                  type="text"
                  className="w-full px-4 py-4 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                  placeholder={
                    searchType === "booking"
                      ? "Enter your Booking ID (e.g., 1234567890)"
                      : "Enter your TMS ID (e.g., SDFW0000123)"
                  }
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                </div>
              </div>
              <button
                onClick={handleFetchShipment}
                disabled={!inputValue || loading}
                className="py-4 px-8 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 font-semibold shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Tracking</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <span>Track Shipment</span>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Results Card */}
        {shipment && (
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8 mb-8">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Shipment Located
                  </h2>
                  <p className="text-gray-600">
                    Tracking information retrieved successfully
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Search Type</div>
                <div className="font-semibold text-gray-900 uppercase">
                  {searchType === "booking" ? "Booking ID" : "TMS ID"}
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 mb-8">
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Tracking Reference
                  </span>
                </div>
                <div className="text-xl font-bold text-gray-900 font-mono">
                  {shipment.trackingId || searchedValue}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                    Current Status
                  </span>
                </div>
                <div className="inline-flex items-center px-3 py-1 rounded-md text-sm font-semibold bg-green-100 text-green-800 border border-green-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  {shipment.status}
                </div>
              </div>
            </div>

            {/* Timeline */}
            {shipment.events && shipment.events.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                  <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wide">
                    Shipment Timeline
                  </h3>
                </div>
                <div className="space-y-4">
                  {shipment.events.map((event, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
                            {event.timestamp}
                          </span>
                        </div>
                        <p className="text-gray-900 font-medium leading-relaxed">
                          {event.statusDescription}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Error State */}
        {!loading && shipment === null && searched && (
          <div className="bg-white rounded-lg shadow-lg border border-red-200 p-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-red-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-800 mb-1">
                  Shipment Not Found
                </h3>
                <p className="text-red-600">
                  No shipment record found for the provided{" "}
                  {searchType === "booking" ? "Booking ID" : "TMS ID"}. Please
                  verify the reference number and try again.
                </p>
                <p className="text-sm text-red-500 mt-2">
                  Contact support if you believe this is an error.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShipmentTracker;
