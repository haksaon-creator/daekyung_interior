import { motion } from 'motion/react';
import { Ruler, Clock, HeartHandshake, CheckCircle } from 'lucide-react';
import { CORE_VALUES } from '../../data';

export const AboutSection = () => {
  return (
    <section id="values" className="bg-brand-charcoal/30 backdrop-blur-sm py-24 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-3 block">OUR PHILOSOPHY</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Why <span className="text-brand-gold">대경인테리어</span>
          </h2>
          <div className="w-12 h-[1px] bg-brand-gold/60 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CORE_VALUES.map((val, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-brand-surface border border-brand-border hover:border-brand-gold/30 rounded-lg p-8 lg:p-10 transition-all duration-300 flex flex-col relative overflow-hidden shadow-xl"
            >
              {/* Subtle light glint behind values card */}
              <div className="absolute -right-16 -top-16 w-36 h-36 bg-brand-gold/5 blur-[50px] group-hover:bg-brand-gold/10 transition-colors" />

              <div className="mb-6 bg-brand-charcoal/50 w-14 h-14 rounded-md border border-brand-border/80 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-black transition-all duration-300">
                {index === 0 && <Ruler className="w-6 h-6 stroke-[1.5]" />}
                {index === 1 && <Clock className="w-6 h-6 stroke-[1.5]" />}
                {index === 2 && <HeartHandshake className="w-6 h-6 stroke-[1.5]" />}
              </div>

              <h3 className="text-xl font-bold mb-4 tracking-tight group-hover:text-brand-gold transition-colors">
                {val.title}
              </h3>
              <p className="text-brand-text-muted text-sm leading-relaxed mb-6 flex-grow font-light">
                {val.description}
              </p>

              {/* Micro bullet-points inside cards for informational thickness */}
              <div className="border-t border-brand-border/60 pt-4 mt-auto">
                <ul className="space-y-2.5">
                  {val.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-xs text-brand-text-muted">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-gold/80 mt-0.5 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
