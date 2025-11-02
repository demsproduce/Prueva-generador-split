import React from 'react';
import type { Contributor } from '../types';
import { User, Trash2, PlusCircle, Info } from 'lucide-react';

interface ContributorCardProps {
  contributor: Contributor;
  onUpdate: (id: string, contributor: Contributor) => void;
  onRemove: (id: string) => void;
  isRemovable: boolean;
  index: number;
}

const proOptions = [
  'N/A', 'ASCAP', 'BMI', 'SESAC', 'GMR', 'SGAE', 'SACM', 'SADAIC', 'AKM', 'GEMA', 'PRS', 'SOCAN', 'APRA AMCOS'
];

const ContributorCard: React.FC<ContributorCardProps> = ({ contributor, onUpdate, onRemove, isRemovable, index }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    let finalValue: string | number = value;

    if (name.endsWith('Share')) {
      let numValue = parseFloat(value);
      
      if (isNaN(numValue)) {
        numValue = 0;
      }
      
      finalValue = Math.max(0, Math.min(100, numValue));
    }

    onUpdate(contributor.id, {
      ...contributor,
      [name]: finalValue,
    });
  };

  const handleTogglePublisher = () => {
    const isEnabling = !contributor.hasPublisher;
    onUpdate(contributor.id, {
      ...contributor,
      hasPublisher: isEnabling,
      // Si se deshabilita, resetear los valores de la editora.
      ...(!isEnabling && {
        publisherName: '',
        publisherPro: 'N/A',
        publisherIpi: '',
        publisherShare: 0,
      }),
    });
  };

  return (
    <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 relative">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
            <div className="bg-indigo-500/20 text-indigo-300 rounded-full p-2">
                <User size={24} />
            </div>
            <h3 className="text-lg font-semibold text-white">Colaborador #{index + 1}</h3>
        </div>
        {isRemovable && (
          <button
            onClick={() => onRemove(contributor.id)}
            className="no-print text-red-400 hover:text-red-300 transition-colors"
            aria-label="Eliminar colaborador"
          >
            <Trash2 size={20} />
          </button>
        )}
      </div>

      {/* Personal Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <InputField label="Nombre Legal Completo" name="legalName" value={contributor.legalName} onChange={handleChange} />
        <InputField label="Seudónimo / Artista" name="alias" value={contributor.alias} onChange={handleChange} />
        <InputField label="Email" name="email" type="email" value={contributor.email} onChange={handleChange} />
        <InputField label="Teléfono" name="phone" type="tel" value={contributor.phone} onChange={handleChange} />
      </div>

      <div className={`grid grid-cols-1 ${contributor.hasPublisher ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-x-6 gap-y-4`}>
        {/* Writer Info */}
        <div className="space-y-4 p-4 bg-gray-800/40 rounded-md border border-gray-600/50">
            <h4 className="font-medium text-indigo-300">Parte del Autor (Writer)</h4>
            <div className="grid grid-cols-2 gap-4">
                <SelectField label="PRO del Autor" name="pro" value={contributor.pro} options={proOptions} onChange={handleChange} />
                <InputField label="Número IPI/CAE" name="ipi" value={contributor.ipi} onChange={handleChange} />
            </div>
            <InputField label="Participación del Autor (%)" name="writerShare" type="number" min="0" max="100" value={contributor.writerShare.toString()} onChange={handleChange} />
        </div>

        {/* Publisher Info or Add Button */}
        {contributor.hasPublisher ? (
          <div className="space-y-4 p-4 bg-gray-800/40 rounded-md border border-gray-600/50 relative">
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-indigo-300">Parte Editorial (Publisher)</h4>
                <button onClick={handleTogglePublisher} className="bg-red-600 hover:bg-red-700 text-white font-bold uppercase text-xs py-1 px-2 rounded-md transition-colors">
                  QUITAR
                </button>
              </div>
               <div className="bg-indigo-900/50 text-indigo-200 text-xs p-2 rounded-md flex items-start gap-2 mt-2">
                <Info size={16} className="flex-shrink-0 mt-0.5" />
                <span>
                  <b>Nota:</b> La participación del autor y la editorial suman tu porcentaje total. Si tu total es 20%, puedes dividirlo en 10% (Autor) y 10% (Editora).
                </span>
              </div>
              <InputField label="Nombre de la Editora" name="publisherName" value={contributor.publisherName} onChange={handleChange} />
              <div className="grid grid-cols-2 gap-4">
                  <SelectField label="PRO de la Editora" name="publisherPro" value={contributor.publisherPro} options={proOptions} onChange={handleChange} />
                  <InputField label="IPI de la Editora" name="publisherIpi" value={contributor.publisherIpi} onChange={handleChange} />
              </div>
              <InputField label="Participación Editorial (%)" name="publisherShare" type="number" min="0" max="100" value={contributor.publisherShare.toString()} onChange={handleChange} />
          </div>
        ) : (
          <div className="flex items-center justify-center p-4 bg-gray-800/20 rounded-md border-2 border-dashed border-gray-600/50 min-h-[238px]">
            <button
              onClick={handleTogglePublisher}
              className="flex items-center gap-2 bg-gray-600 hover:bg-gray-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              <PlusCircle size={20} />
              Añadir Editora
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, ...props }) => (
    <div className="flex flex-col">
        <label htmlFor={props.name} className="text-sm font-medium text-gray-300 mb-1">{label}</label>
        <input {...props} id={props.name} className="bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500" />
    </div>
);

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    options: string[];
}

const SelectField: React.FC<SelectFieldProps> = ({ label, options, ...props }) => (
     <div className="flex flex-col">
        <label htmlFor={props.name} className="text-sm font-medium text-gray-300 mb-1">{label}</label>
        <select {...props} id={props.name} className="bg-gray-700 border border-gray-600 text-white rounded-md p-2 focus:ring-indigo-500 focus:border-indigo-500">
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);


export default ContributorCard;