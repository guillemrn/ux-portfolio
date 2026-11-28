import { useState } from 'react';
import { motion } from 'framer-motion';
import { AuraHero } from '../components/aura/AuraHero';
import { Process, FAQ } from '../components/aura/Sections';
import { About } from '../components/aura/About';
import { Problems } from '../components/aura/Problems';
import { Services } from '../components/aura/Services';
import { Work } from '../components/aura/Work';
import { Diagnostic } from '../components/aura/Diagnostic';
import { Contact } from '../components/aura/Contact';

export const Home: React.FC = () => {
  const [diagnosis, setDiagnosis] = useState('');
  const [service, setService] = useState('');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <AuraHero />
      <Problems onPick={setDiagnosis} />
      <Services />
      <Diagnostic onResult={(r) => { setDiagnosis(r.message); setService(r.service); }} />
      <Work />
      <Process />
      <About />
      <FAQ />
      <Contact prefill={diagnosis} prefillService={service} />
    </motion.div>
  );
};
