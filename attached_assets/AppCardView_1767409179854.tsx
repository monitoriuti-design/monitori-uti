/**
 * VERSÃO EM CARDS - Salva para uso futuro
 * 
 * Esta é a versão com visualização em cards e abas.
 * Para usar esta versão, importe e use este componente em App.tsx
 */

import { PatientHeader } from './PatientHeader';
import { ProblemsList } from './ProblemsList';
import { MedicalHistory } from './MedicalHistory';
import { EvolutionSection } from './EvolutionSection';
import { MedicationList } from './MedicationList';
import { LabResults } from './LabResults';
import { Brain, HeartPulse, Activity, Thermometer, User } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function AppCardView() {
  // Dados de exemplo baseados no documento fornecido
  const patient = {
    name: "JAQUELINE DO CARMO SILVA",
    age: 21,
    gender: "Feminino",
    bed: "A",
    record: "6828740",
    admissionDate: "17/11/2025",
    diagnosis: "UNIDADE DE CIRURGIA",
  };

  const problems = [
    { description: "CEFALEIA + CRISES CONVULSIVAS A/E", priority: 'high' as const },
    { description: "METÁSTASES TUMORAIS MÚLTIPLAS CEREBRAIS", priority: 'high' as const },
    { description: "CRANIECTOMIA DESCOMPRESSIVA E RESSECÇÃO DE LESÃO EM CEREBELAR", priority: 'medium' as const },
    { description: "HIPENTENSÃO INTRACRANIANA (EDEMA PERITUMORAL NÃO SABER)", priority: 'high' as const },
    { description: "HIPONATREMIA EM 20/11 - A8 OH", priority: 'medium' as const },
  ];

  const admissionHistory = `Paciente sexo feminino, 21 anos, internada em 17/11/2025 após apresentar episódios de cefaleia e crises convulsivas. 

Realizada tomografia computadorizada que evidenciou múltiplas lesões compatíveis com metástases cerebrais. 

Submetida a craniectomia descompressiva em 19/11/2025 com evolução satisfatória no pós-operatório imediato. Mantida em sedação em ventilação mecânica no pós-operatório.

Exames laboratoriais evidenciaram hiponatremia que foi corrigida com reposição venosa de sódio.`;

  const neurologicData = [
    { label: "Glasgow", value: "15", status: 'normal' as const },
    { label: "Pupilas", value: "Isocóricas e fotorreagentes", status: 'normal' as const },
    { label: "Força Muscular", value: "Grau V em 4 membros" },
    { label: "Sedação", value: "Sem sedação em ar ambiente" },
  ];

  const cardiovascularData = [
    { label: "Ritmo", value: "Regular 2T BNF" },
    { label: "PA", value: "120/80 mmHg", status: 'normal' as const },
    { label: "FC", value: "78 bpm", status: 'normal' as const },
    { label: "Perfusão", value: "Boa perfusão periférica" },
  ];

  const respiratoryData = [
    { label: "Ventilação", value: "Espontânea em ar ambiente" },
    { label: "SpO2", value: "98%", status: 'normal' as const },
    { label: "FR", value: "16 irpm", status: 'normal' as const },
    { label: "Ausculta", value: "MV+ sem RA bilateralmente" },
  ];

  const infectoData = [
    { label: "Temperatura", value: "36.8°C", status: 'normal' as const },
    { label: "Antibiótico", value: "Cefepime + Vancomicina" },
    { label: "Hemoculturas", value: "Negativas" },
  ];

  const antibiotics = [
    { name: "Cefepime", dose: "2g", route: "EV", frequency: "8/8h", type: 'antibiotic' as const },
    { name: "Vancomicina", dose: "1g", route: "EV", frequency: "12/12h", type: 'antibiotic' as const },
  ];

  const regularMeds = [
    { name: "Dipirona", dose: "1g", route: "EV", frequency: "6/6h", type: 'regular' as const },
    { name: "Omeprazol", dose: "40mg", route: "EV", frequency: "24/24h", type: 'regular' as const },
    { name: "Dexametasona", dose: "4mg", route: "EV", frequency: "6/6h", type: 'regular' as const },
  ];

  const labResults = [
    { test: "Hemoglobina", value: "12.1", unit: "g/dL", reference: "12-16 g/dL", status: 'normal' as const },
    { test: "Leucócitos", value: "11.5", unit: "mil/mm³", reference: "4-11 mil/mm³", status: 'high' as const },
    { test: "Plaquetas", value: "245", unit: "mil/mm³", reference: "150-450 mil/mm³", status: 'normal' as const },
    { test: "Sódio", value: "138", unit: "mEq/L", reference: "135-145 mEq/L", status: 'normal' as const },
    { test: "Potássio", value: "4.2", unit: "mEq/L", reference: "3.5-5.0 mEq/L", status: 'normal' as const },
    { test: "Creatinina", value: "0.8", unit: "mg/dL", reference: "0.6-1.2 mg/dL", status: 'normal' as const },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Monitori</h1>
                <p className="text-xs text-gray-500">Assistente Pessoal de UTI</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">21 de Dezembro, 2025</span>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-gray-600" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <PatientHeader patient={patient} />

        <Tabs defaultValue="evolution" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="evolution">Evolução</TabsTrigger>
            <TabsTrigger value="problems">Problemas</TabsTrigger>
            <TabsTrigger value="exams">Exames</TabsTrigger>
            <TabsTrigger value="medications">Medicações</TabsTrigger>
          </TabsList>

          <TabsContent value="evolution" className="space-y-6">
            <MedicalHistory content={admissionHistory} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EvolutionSection
                title="Neurológico"
                icon={Brain}
                items={neurologicData}
                color="purple"
              />
              <EvolutionSection
                title="Cardiovascular"
                icon={HeartPulse}
                items={cardiovascularData}
                color="red"
              />
              <EvolutionSection
                title="Respiratório"
                icon={Activity}
                items={respiratoryData}
                color="blue"
              />
              <EvolutionSection
                title="Infectologia"
                icon={Thermometer}
                items={infectoData}
                color="orange"
              />
            </div>
          </TabsContent>

          <TabsContent value="problems">
            <ProblemsList problems={problems} />
          </TabsContent>

          <TabsContent value="exams">
            <LabResults results={labResults} />
          </TabsContent>

          <TabsContent value="medications" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MedicationList
                medications={antibiotics}
                title="Antimicrobianos"
                type="antibiotic"
              />
              <MedicationList
                medications={regularMeds}
                title="Prescrições Regulares"
                type="regular"
              />
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer Info */}
        <div className="mt-8 p-4 bg-white rounded-lg border text-center">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Responsável pelo plantão:</span> Dr. João Silva (CRM 123456) • 
            <span className="ml-2 font-medium">Enfermeiro:</span> Maria Santos (COREN 654321)
          </p>
        </div>
      </main>
    </div>
  );
}
