import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { motion } from "motion/react";
import { PROVINCES } from "../constants.ts";
import { ComplianceStatus } from "../types.ts";
import { Filter, Search, Maximize2, Minimize2, Info } from "lucide-react";
import { fetchOperators } from "../api/operator.ts";
// Fix for default marker icons in Leaflet + Webpack/Vite
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { fetchWards, fetchDistricts } from "../api/map.ts";
import { GeoJSON } from "react-leaflet";
import type { FeatureCollection, Geometry, Feature } from "geojson";
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const createColoredMarker = (color: string) => {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
};

const mapIcons = {
  [ComplianceStatus.Compliant]: createColoredMarker("#1E8449"),
  [ComplianceStatus.UnderReview]: createColoredMarker("#F39C12"),
  [ComplianceStatus.NonCompliant]: createColoredMarker("#C0392B"),
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function GISMap() {
  const [operators, setOperators] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [wards, setWards] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  console.log("operators", operators);
  const [selectedProvinces, setSelectedProvinces] = useState<string[]>(
    PROVINCES.slice(0, 3),
  );
  const [activeFilters, setActiveFilters] = useState<ComplianceStatus[]>([
    ComplianceStatus.Compliant,
    ComplianceStatus.UnderReview,
    ComplianceStatus.NonCompliant,
  ]);

  const toggleProvince = (p: string) => {
    setSelectedProvinces((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    );
  };

  const toggleStatus = (s: ComplianceStatus) => {
    setActiveFilters((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );
  };
  const filteredOperators = (operators || []).filter(
    (op) =>
      selectedProvinces.includes(op.province) &&
      activeFilters.includes(op.status),
  );
  useEffect(() => {
    const loadMapData = async () => {
      try {
        setLoading(true);

        const [opRes, wardRes] = await Promise.all([
          fetchOperators(),
          fetchWards(),
        ]);

        console.log("WARD SAMPLE:", wardRes[0]);
        console.log("OPERATOR SAMPLE:", opRes.data[0]);

        // Build ward coordinate lookup by WSUC_ID
        const wardCoordMap = {};
        wardRes.forEach((ward) => {
          const id = ward.properties?.WSUC_ID;
          const geometry = ward.geometry;

          if (id && geometry?.coordinates) {
            if (geometry.type === "Polygon") {
              const ring = geometry.coordinates[0];
              wardCoordMap[id] = {
                lat: ring.reduce((s, p) => s + p[1], 0) / ring.length,
                lng: ring.reduce((s, p) => s + p[0], 0) / ring.length,
              };
            } else if (geometry.type === "Point") {
              wardCoordMap[id] = {
                lat: geometry.coordinates[1],
                lng: geometry.coordinates[0],
              };
            }
          }
        });

        console.log("WARD COORD MAP:", wardCoordMap);

        // Match operators to ward coordinates
        const operatorsWithCoords = opRes.data
          .map((op) => {
            const coords = wardCoordMap[op.WSUC_ID];
            if (!coords) return null;
            return {
              ...op,
              lat: coords.lat,
              lng: coords.lng,
              status: getStatus(op.Summary_Index?.SPI),
              name: op.WSUC_Name,
              province: op.Location?.Province_Name,
              district: op.Location?.District_Name,
              kpiScore: op.Summary_Index?.SPI
                ? op.Summary_Index.SPI.toFixed(1)
                : "N/A",
            };
          })
          .filter(Boolean);

        console.log("MATCHED OPERATORS:", operatorsWithCoords.length);
        setOperators(operatorsWithCoords);
      } catch (err) {
        console.error("Map error:", err);
        setError("Failed to load map data");
      } finally {
        setLoading(false);
      }
    };

    loadMapData();
  }, []);
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="h-[calc(100vh-160px)] flex gap-8"
    >
      {/* Search & Filter Left Panel */}
      <motion.div
        variants={item}
        className="w-[320px] bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
            <Filter className="w-4 h-4 text-accent" />
            Geography Filter
          </h3>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search province/district..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 text-xs"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
              Select Provinces
            </h4>
            <div className="space-y-2">
              {PROVINCES.map((p) => (
                <label
                  key={p}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedProvinces.includes(p)}
                      onChange={() => toggleProvince(p)}
                      className="peer appearance-none w-5 h-5 bg-slate-100 border border-slate-300 rounded-md checked:bg-accent checked:border-accent transition-all cursor-pointer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 pointer-events-none text-white font-bold text-[10px]">
                      ✓
                    </div>
                  </div>
                  <span className="text-sm font-medium text-slate-600 group-hover:text-primary transition-colors">
                    {p}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
              Compliance Status
            </h4>
            <div className="space-y-3">
              {Object.values(ComplianceStatus).map((status) => (
                <label
                  key={status}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={activeFilters.includes(status)}
                    onChange={() => toggleStatus(status)}
                    className="hidden"
                  />
                  <div
                    className={`flex-1 flex items-center justify-between px-3 py-2 rounded-lg border-2 transition-all ${
                      activeFilters.includes(status)
                        ? "bg-slate-50 border-accent/20 ring-2 ring-accent/5"
                        : "border-transparent text-slate-400 opacity-60"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          status === ComplianceStatus.Compliant
                            ? "bg-success"
                            : status === ComplianceStatus.UnderReview
                              ? "bg-warning"
                              : "bg-danger"
                        }`}
                      ></div>
                      <span className="text-xs font-bold">{status}</span>
                    </div>
                    {activeFilters.includes(status) && (
                      <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[10px] font-medium text-slate-500">
            Showing {filteredOperators.length} locations on map
          </span>
        </div>
      </motion.div>

      {/* Map Content */}
      <motion.div
        variants={item}
        className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 p-2 relative overflow-hidden"
      >
        <MapContainer
          center={[28.3949, 84.124]}
          zoom={7}
          scrollWheelZoom={true}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {/* <GeoJSON
            data={{
              type: "FeatureCollection",
              features: wards,
            }}
            style={() => ({
              color: "#2563eb",
              weight: 1,
              fillOpacity: 0.2,
            })}
          /> */}
          <Marker position={[27.7172, 85.324]}>
            <Popup>Test Marker — Kathmandu</Popup>
          </Marker>

          {filteredOperators?.map((op) => (
            <Marker
              key={op.id}
              position={[op.lat, op.lng]}
              icon={mapIcons[op.status]}
            >
              <Popup className="operator-popup">
                <div className="p-1 min-w-[200px]">
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-bold text-white ${
                        op.status === ComplianceStatus.Compliant
                          ? "bg-success"
                          : op.status === ComplianceStatus.UnderReview
                            ? "bg-warning"
                            : "bg-danger"
                      }`}
                    >
                      {op.status}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400">
                      {op.licenseId}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-primary mb-1">
                    {op.name}
                  </h4>
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="text-[10px] text-slate-500 font-medium">
                      {op.district}, {op.province}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">
                      Overall SPI
                    </span>
                    <span className="text-sm font-bold text-primary">
                      {op.kpiScore}%
                    </span>
                  </div>
                  <button className="w-full mt-3 py-2 bg-primary text-white text-[10px] font-bold rounded-md hover:bg-primary-dark transition-colors">
                    View Comprehensive Report
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Floating Controls */}
        <div className="absolute top-6 right-6 z-[1000] flex flex-col gap-2">
          <button className="bg-white p-2 rounded-lg shadow-lg hover:bg-slate-50 transition-colors border border-slate-100">
            <Maximize2 className="w-5 h-5 text-slate-600" />
          </button>
          <button className="bg-white p-2 rounded-lg shadow-lg hover:bg-slate-50 transition-colors border border-slate-100">
            <Minimize2 className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 right-6 z-[1000] bg-white p-4 rounded-xl shadow-xl border border-slate-200">
          <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
            Map Legend
          </h5>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <span className="text-xs font-semibold text-slate-600">
                Compliant (Score {">"}70)
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-warning"></div>
              <span className="text-xs font-semibold text-slate-600">
                Under Review (40-70)
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-danger"></div>
              <span className="text-xs font-semibold text-slate-600">
                Non-Compliant ({"<"}40)
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
