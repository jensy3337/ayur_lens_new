import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, BookOpen, Activity, RefreshCw } from 'lucide-react';

export default function PlantResult({ result, imagePreview, onReset }) {
  const { plantData, confidenceScore } = result;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="result-card bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
    >
      <div className="result-hero relative h-48 bg-emerald-900">
        <img src={imagePreview} className="w-full h-full object-cover opacity-60" alt="Scanned plant" />
        <div className="result-title absolute bottom-4 left-4 text-white">
          <h2 className="text-3xl font-bold">{plantData.commonName}</h2>
          <p className="text-emerald-200 italic">{plantData.scientificName}</p>
        </div>
        <div className="result-match absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
          {confidenceScore}% Match
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Description & Systems */}
        <div>
          <p className="text-gray-700 leading-relaxed">{plantData.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {plantData.ayushSystems.map(sys => (
              <span key={sys} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider">
                {sys}
              </span>
            ))}
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Uses & Precautions grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="flex items-center text-lg font-semibold text-gray-800">
              <Activity className="w-5 h-5 mr-2 text-emerald-500" /> Educational Uses
            </h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
              {plantData.uses.map((use, idx) => <li key={idx}>{use}</li>)}
            </ul>
          </div>

          <div className="space-y-3 bg-red-50 p-4 rounded-xl border border-red-100">
            <h3 className="flex items-center text-lg font-semibold text-red-800">
              <ShieldAlert className="w-5 h-5 mr-2 text-red-500" /> Precautions
            </h3>
            <ul className="list-disc list-inside text-red-700 space-y-1 text-sm">
              {plantData.precautions.map((precaution, idx) => <li key={idx}>{precaution}</li>)}
            </ul>
          </div>
        </div>

        {/* Active Compounds & Similar */}
        <div className="space-y-3">
           <h3 className="flex items-center text-lg font-semibold text-gray-800">
              <BookOpen className="w-5 h-5 mr-2 text-indigo-500" /> Phytochemistry
            </h3>
            <p className="text-sm text-gray-600">
              <strong>Active Compounds:</strong> {plantData.activeCompounds.join(", ")}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Similar Plants:</strong> {plantData.similarPlants.join(", ")}
            </p>
        </div>

        <button 
          onClick={onReset}
          className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 rounded-xl transition-colors flex items-center justify-center"
        >
          <RefreshCw className="w-4 h-4 mr-2" /> Scan Another Plant
        </button>
      </div>
    </motion.div>
  );
}
