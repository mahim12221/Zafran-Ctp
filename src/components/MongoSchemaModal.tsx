import React, { useState } from 'react';
import {
  X,
  Database,
  Table,
  Key,
  Layers,
  Search,
  Copy,
  Check,
  Code,
  FileText,
  Server,
  Zap,
  ShieldCheck,
  TrendingUp,
  MapPin
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MONGO_DB_SCHEMA_DOCUMENTATION } from '../data/mongoSchema';

export const MongoSchemaModal: React.FC = () => {
  const { activeModal, setActiveModal } = useStore();
  const [selectedCollection, setSelectedCollection] = useState<'users' | 'vendors' | 'products' | 'orders' | 'reviews'>('users');
  const [activeSubTab, setActiveSubTab] = useState<'schema' | 'indexes' | 'sample' | 'pipelines'>('schema');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (activeModal !== 'mongo-schema') return null;

  const currentDoc = MONGO_DB_SCHEMA_DOCUMENTATION[selectedCollection];

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div
      id="mongo-schema-modal-overlay"
      className="fixed inset-0 z-50 bg-[#1E2319]/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      onClick={() => setActiveModal(null)}
    >
      <div
        id="mongo-schema-modal-card"
        className="bg-[#FAF9F6] rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E5E0D8] relative animate-in fade-in zoom-in-95 text-[#2C2C2C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E5E0D8] bg-[#F4F1EA] rounded-t-3xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#5A5A40] text-[#FAF9F6] flex items-center justify-center shadow-xs">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-[#2C2C2C]">
                  MongoDB Production Database Schema
                </h2>
                <span className="px-2 py-0.5 bg-[#EDE8DF] text-[#5A5A40] border border-[#D8D2C2] text-[10px] font-black uppercase rounded">
                  MongoDB 6.0+ / Mongoose
                </span>
              </div>
              <p className="text-xs text-[#7D7971]">
                High-performance relational-capable document store schema for Bangladesh e-commerce
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveModal(null)}
            className="p-2 text-[#7D7971] hover:text-[#2C2C2C] hover:bg-[#EDE8DF] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Collection Selector Tabs */}
        <div className="px-4 sm:px-6 pt-4 border-b border-[#E5E0D8] flex items-center gap-2 overflow-x-auto pb-2">
          {(['users', 'vendors', 'products', 'orders', 'reviews'] as const).map((col) => (
            <button
              key={col}
              onClick={() => setSelectedCollection(col)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer capitalize ${
                selectedCollection === col
                  ? 'bg-[#242A1D] text-[#FAF9F6]'
                  : 'bg-[#F4F1EA] text-[#6E6A61] border border-[#E5E0D8] hover:bg-[#EDE8DF]'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>{col}</span>
            </button>
          ))}
        </div>

        {/* Sub-Tabs (Schema, Indexes, Sample Doc, Aggregations) */}
        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#F4F1EA] p-4 rounded-2xl border border-[#E5E0D8]">
            <div>
              <h3 className="text-sm font-black text-[#2C2C2C] capitalize">
                Collection: <span className="font-mono text-[#5A5A40]">db.{currentDoc.collectionName}</span>
              </h3>
              <p className="text-xs text-[#7D7971] mt-0.5">{currentDoc.description}</p>
            </div>

            {/* Sub-tab pills */}
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#D8D2C2] self-start sm:self-auto">
              <button
                onClick={() => setActiveSubTab('schema')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeSubTab === 'schema'
                    ? 'bg-[#5A5A40] text-[#FAF9F6]'
                    : 'text-[#6E6A61] hover:text-[#2C2C2C]'
                }`}
              >
                Mongoose Schema
              </button>
              <button
                onClick={() => setActiveSubTab('indexes')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeSubTab === 'indexes'
                    ? 'bg-[#5A5A40] text-[#FAF9F6]'
                    : 'text-[#6E6A61] hover:text-[#2C2C2C]'
                }`}
              >
                Indexes ({currentDoc.indexes.length})
              </button>
              <button
                onClick={() => setActiveSubTab('sample')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeSubTab === 'sample'
                    ? 'bg-[#5A5A40] text-[#FAF9F6]'
                    : 'text-[#6E6A61] hover:text-[#2C2C2C]'
                }`}
              >
                Sample JSON
              </button>
              <button
                onClick={() => setActiveSubTab('pipelines')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeSubTab === 'pipelines'
                    ? 'bg-[#5A5A40] text-[#FAF9F6]'
                    : 'text-[#6E6A61] hover:text-[#2C2C2C]'
                }`}
              >
                Aggregations ({currentDoc.aggregationPipelines.length})
              </button>
            </div>
          </div>

          {/* Sub-tab 1: Mongoose Schema */}
          {activeSubTab === 'schema' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#6E6A61] flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-[#5A5A40]" /> Schema Definition with Validations & References
                </span>
                <button
                  onClick={() => handleCopy(currentDoc.documentStructure, 'schema')}
                  className="px-2.5 py-1 bg-[#FAF9F6] border border-[#D8D2C2] hover:bg-[#EDE8DF] rounded-lg text-xs font-bold text-[#2C2C2C] flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'schema' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'schema' ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>

              <pre className="p-4 bg-[#1E2319] text-[#EDE8DF] rounded-2xl overflow-x-auto text-xs font-mono border border-[#383E31] leading-relaxed max-h-[55vh]">
                {currentDoc.documentStructure}
              </pre>
            </div>
          )}

          {/* Sub-tab 2: Indexes */}
          {activeSubTab === 'indexes' && (
            <div className="space-y-3">
              <div className="text-xs text-[#7D7971]">
                Optimized compound, text, unique, and geospatial 2dsphere indexes configured for this collection:
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentDoc.indexes.map((idx, index) => (
                  <div
                    key={index}
                    className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#2C2C2C] font-mono">{idx.name}</span>
                      {idx.options?.unique && (
                        <span className="px-2 py-0.5 bg-[#8C3E3E]/10 text-[#8C3E3E] border border-[#8C3E3E]/30 text-[10px] font-bold rounded">
                          Unique
                        </span>
                      )}
                    </div>
                    <div className="p-2.5 bg-white rounded-xl border border-[#D8D2C2] font-mono text-xs text-[#5A5A40]">
                      {JSON.stringify(idx.keys, null, 2)}
                    </div>
                    {idx.options && (
                      <div className="text-[11px] text-[#7D7971]">
                        Options: {JSON.stringify(idx.options)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sub-tab 3: Sample JSON */}
          {activeSubTab === 'sample' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#6E6A61] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#5A5A40]" /> Sample Production Document
                </span>
                <button
                  onClick={() => handleCopy(JSON.stringify(currentDoc.sampleDocument, null, 2), 'sample')}
                  className="px-2.5 py-1 bg-[#FAF9F6] border border-[#D8D2C2] hover:bg-[#EDE8DF] rounded-lg text-xs font-bold text-[#2C2C2C] flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'sample' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'sample' ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>

              <pre className="p-4 bg-[#1E2319] text-[#A8D5BA] rounded-2xl overflow-x-auto text-xs font-mono border border-[#383E31] leading-relaxed max-h-[55vh]">
                {JSON.stringify(currentDoc.sampleDocument, null, 2)}
              </pre>
            </div>
          )}

          {/* Sub-tab 4: Aggregation Pipelines */}
          {activeSubTab === 'pipelines' && (
            <div className="space-y-4">
              {currentDoc.aggregationPipelines.map((pipe, pIndex) => (
                <div
                  key={pIndex}
                  className="p-4 bg-[#F4F1EA] rounded-2xl border border-[#E5E0D8] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#2C2C2C]">{pipe.name}</h4>
                      <p className="text-[11px] text-[#7D7971]">{pipe.description}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(JSON.stringify(pipe.pipeline, null, 2), `pipe_${pIndex}`)}
                      className="px-2.5 py-1 bg-white border border-[#D8D2C2] hover:bg-[#FAF9F6] rounded-lg text-xs font-bold text-[#2C2C2C] flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      {copiedKey === `pipe_${pIndex}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>Copy Pipeline</span>
                    </button>
                  </div>

                  <pre className="p-3 bg-[#1E2319] text-[#EDE8DF] rounded-xl overflow-x-auto text-xs font-mono border border-[#383E31] leading-relaxed">
                    {JSON.stringify(pipe.pipeline, null, 2)}
                  </pre>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
