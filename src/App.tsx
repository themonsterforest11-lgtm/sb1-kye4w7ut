import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';

export default function App() {
  const team = [
    {
      name: 'Max',
      role: 'Options Analyst',
      bio: 'Max is a finance student specialized in derivatives and options pricing. He focuses on real-case strategy backtests, risk metrics (Greeks), and explaining complex models in simple terms.',
      image: '/images/max.jpg'
    },
    {
      name: 'Polina',
      role: 'Research & Content',
      bio: 'Polina creates educational content and visual explanations. She researches market behavior, prepares short case studies and helps translate quantitative results into presentations for peers.',
      image: '/images/polina.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">OptionsLab</h1>
            <p className="text-sm text-slate-500 mt-1">Student exploration of options trading</p>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#about" className="text-slate-600 hover:text-slate-900 transition">About</a>
            <a href="#options" className="text-slate-600 hover:text-slate-900 transition">Concepts</a>
            <a href="#contact" className="text-slate-600 hover:text-slate-900 transition">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="py-16 sm:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Learn options with a student team
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              OptionsLab is a student project created to explain the fundamentals of options trading and demonstrate how practical strategies work. Our content is educational in nature and not investment advice.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#about"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition text-center"
              >
                Meet the team
              </a>
              <a
                href="#options"
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition text-center"
              >
                Learn concepts
              </a>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100">
            <div className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">Key Concept</div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Call vs Put</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              A <span className="font-semibold">call</span> option gives the buyer the right to buy an asset at a specific price. A <span className="font-semibold">put</span> option gives the buyer the right to sell an asset at a specific price.
            </p>
            <div className="pt-4 border-t border-blue-200">
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Essential terms</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
                <div>Strike price</div>
                <div>Premium</div>
                <div>Expiration date</div>
                <div>Greeks (Greeks)</div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-16 sm:py-24">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">The Team</h2>
            <p className="text-slate-600">Meet the students behind OptionsLab</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {team.map(member => (
              <div
                key={member.name}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group"
              >
                <div className="h-48 overflow-hidden bg-slate-200">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <p className="text-sm font-medium text-blue-600 mt-1">{member.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mt-4">{member.bio}</p>
                  <div className="flex gap-3 mt-5">
                    <button className="text-xs font-medium border border-slate-300 px-3 py-2 rounded-full hover:border-blue-600 hover:text-blue-600 transition flex items-center gap-1">
                      <ExternalLink size={14} />
                      LinkedIn
                    </button>
                    <button className="text-xs font-medium border border-slate-300 px-3 py-2 rounded-full hover:border-blue-600 hover:text-blue-600 transition flex items-center gap-1">
                      <ExternalLink size={14} />
                      Portfolio
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="options" className="py-16 sm:py-24">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-12">Options 101</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">What is an option?</h3>
                <p className="text-slate-600 leading-relaxed">
                  An option is a financial contract that gives the holder the right, but not the obligation, to buy or sell an underlying asset at a pre-agreed price on or before the expiration date.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Key terminology</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex gap-3">
                    <span className="font-semibold text-blue-600 flex-shrink-0">•</span>
                    <span><span className="font-medium">Premium</span> — price you pay for the option</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-blue-600 flex-shrink-0">•</span>
                    <span><span className="font-medium">Strike</span> — exercise price of the asset</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-blue-600 flex-shrink-0">•</span>
                    <span><span className="font-medium">Expiration</span> — contract end date</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Simple strategy</h3>
                <p className="text-slate-600 leading-relaxed mb-3">
                  <span className="font-medium text-slate-900">Covered Call</span> — Own the stock and sell call options against it to generate income while capping your upside potential.
                </p>
                <p className="text-xs text-slate-500">This is a moderately bullish strategy.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 sm:py-24 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Get in touch</h2>
          <p className="text-slate-600 mb-6 max-w-md mx-auto">
            Have questions about the project? We'd love to hear from you.
          </p>
          <a
            href="mailto:team@optionslab.example"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            <Mail size={20} />
            Send us an email
          </a>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-slate-500">
          <p>© 2024 OptionsLab — Student project. Educational purposes only.</p>
          <p className="mt-2 text-xs text-slate-400">Not investment advice. For learning purposes.</p>
        </div>
      </footer>
    </div>
  );
}
