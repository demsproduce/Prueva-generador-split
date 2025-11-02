import React, { useState, useMemo } from 'react';
import type { SplitSheet, Contributor } from '../types';
import ContributorCard from './ContributorCard';
import ProgressCircle from './ProgressCircle';
import { Plus, Printer, AlertTriangle } from 'lucide-react';

const SplitSheetForm: React.FC = () => {
  const [splitSheet, setSplitSheet] = useState<SplitSheet>({
    workTitle: '',
    creationDate: new Date().toISOString().split('T')[0],
    alternateTitles: '',
    contributors: [
      {
        id: crypto.randomUUID(),
        legalName: '',
        alias: '',
        email: '',
        phone: '',
        pro: 'N/A',
        ipi: '',
        writerShare: 0,
        publisherName: '',
        publisherPro: 'N/A',
        publisherIpi: '',
        publisherShare: 0,
        hasPublisher: false,
      },
    ],
  });

  const handleWorkInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSplitSheet({ ...splitSheet, [e.target.name]: e.target.value });
  };

  const handleContributorChange = (id: string, updatedContributor: Contributor) => {
    setSplitSheet(prev => ({
      ...prev,
      contributors: prev.contributors.map(c => (c.id === id ? updatedContributor : c)),
    }));
  };

  const addContributor = () => {
    setSplitSheet(prev => ({
      ...prev,
      contributors: [
        ...prev.contributors,
        {
          id: crypto.randomUUID(),
          legalName: '',
          alias: '',
          email: '',
          phone: '',
          pro: 'N/A',
          ipi: '',
          writerShare: 0,
          publisherName: '',
          publisherPro: 'N/A',
          publisherIpi: '',
          publisherShare: 0,
          hasPublisher: false,
        },
      ],
    }));
  };

  const removeContributor = (id: string) => {
    setSplitSheet(prev => ({
      ...prev,
      contributors: prev.contributors.filter(c => c.id !== id),
    }));
  };

  const totals = useMemo(() => {
    return splitSheet.contributors.reduce(
      (acc, curr) => {
        acc.writer += Number(curr.writerShare) || 0;
        acc.publisher += Number(curr.publisherShare) || 0;
        return acc;
      },
      { writer: 0, publisher: 0 }
    );
  }, [splitSheet.contributors]);
  
  const totalShare = totals.writer + totals.publisher;
  const isTotalCorrect = Math.abs(totalShare - 100) < 0.01;
  const isTotalOver = totalShare > 100.01;

  return (
    <div className="print-container bg-gray-800 p-6 md:p-8 rounded-xl shadow-2xl space-y-8">
      {/* Work Info Section */}
      <div className="border-b border-gray-700 pb-6">
        <h2 className="text-xl font-semibold text-indigo-300 mb-4">Información de la Obra</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col">
            <label htmlFor="workTitle" className="text-sm font-medium text-gray-300 mb-2">Título de la Obra</label>
            <input id="workTitle" name="workTitle" type="text" value={splitSheet.workTitle} onChange={handleWorkInfoChange} className="bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>
          <div className="flex flex-col">
            <label htmlFor="creationDate" className="text-sm font-medium text-gray-300 mb-2">Fecha de Creación</label>
            <input id="creationDate" name="creationDate" type="date" value={splitSheet.creationDate} onChange={handleWorkInfoChange} className="bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>
          <div className="flex flex-col">
            <label htmlFor="alternateTitles" className="text-sm font-medium text-gray-300 mb-2">Títulos Alternativos (AKA)</label>
            <input id="alternateTitles" name="alternateTitles" type="text" value={splitSheet.alternateTitles} onChange={handleWorkInfoChange} className="bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500"/>
          </div>
        </div>
      </div>

      {/* Contributors Section */}
      <div>
        <h2 className="text-xl font-semibold text-indigo-300 mb-4">Colaboradores</h2>
        <div className="space-y-6">
          {splitSheet.contributors.map((contributor, index) => (
            <ContributorCard
              key={contributor.id}
              contributor={contributor}
              onUpdate={handleContributorChange}
              onRemove={removeContributor}
              isRemovable={splitSheet.contributors.length > 1}
              index={index}
            />
          ))}
        </div>
      </div>
      
       {/* Totals & Actions Section */}
      <div className="no-print pt-6 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-6 p-4 rounded-lg bg-gray-700/50">
           <ProgressCircle percentage={totalShare} />
           <div>
            {(!isTotalCorrect || isTotalOver) && (
                <div className={`flex items-center gap-2 mb-2 ${isTotalOver ? 'text-red-400' : 'text-yellow-400'}`}>
                    <AlertTriangle size={20} />
                    <span className="font-semibold">{isTotalOver ? 'El total supera el 100%' : 'La suma total debe ser 100%'}</span>
                </div>
            )}
            <div className="text-sm text-gray-400">
                Autor: <span className="font-bold text-gray-300">{totals.writer.toFixed(2)}%</span>
            </div>
            <div className="text-sm text-gray-400">
                Editora: <span className="font-bold text-gray-300">{totals.publisher.toFixed(2)}%</span>
            </div>
           </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={addContributor} className="flex items-center gap-2 bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus size={20} />
            Añadir Colaborador
          </button>
          <button onClick={() => window.print()} className="flex items-center gap-2 bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-gray-500 transition-colors">
            <Printer size={20} />
            Imprimir / Guardar PDF
          </button>
        </div>
      </div>
      
      {/* Print-only Totals */}
       <div className="hidden print:block pt-6 border-t border-gray-700 mt-8">
            <h3 className="text-lg font-semibold mb-2">Totales de Participación</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-2 bg-gray-200 rounded">
                    <p className="font-bold text-black">Autor (Writer)</p>
                    <p className="text-xl text-black">{totals.writer.toFixed(2)}%</p>
                </div>
                 <div className="p-2 bg-gray-200 rounded">
                    <p className="font-bold text-black">Editora (Publisher)</p>
                    <p className="text-xl text-black">{totals.publisher.toFixed(2)}%</p>
                </div>
                 <div className="p-2 bg-gray-300 rounded">
                    <p className="font-bold text-black">Total</p>
                    <p className="text-xl text-black">{(totals.writer + totals.publisher).toFixed(2)}%</p>
                </div>
            </div>
      </div>

       {/* Print-only Signature Section */}
       <div className="hidden print:block pt-12 mt-12 border-t border-gray-400 text-black">
          <h3 className="text-xl font-bold text-center mb-6">Acuerdo y Firmas</h3>
          <p className="text-sm text-center mb-12 max-w-4xl mx-auto">
            Los abajo firmantes, en su calidad de coautores y/o titulares de derechos, por la presente certifican y aceptan irrevocablemente los porcentajes de participación y propiedad intelectual de la obra musical titulada <span className="font-bold">"{splitSheet.workTitle || '[Título de la Obra]'}"</span> como se detalla en este documento. Este acuerdo es completo, vinculante y representa la totalidad del entendimiento entre las partes.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {splitSheet.contributors.map(c => (
              <div key={c.id} className="flex flex-col justify-end pt-8">
                <div className="border-b-2 border-black h-8 mb-2"></div>
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-base">{c.legalName || '[Nombre Legal Completo]'}</p>
                  <p className="text-xs font-bold uppercase text-gray-700">Firma</p>
                </div>
              </div>
            ))}
          </div>
       </div>

    </div>
  );
};

export default SplitSheetForm;