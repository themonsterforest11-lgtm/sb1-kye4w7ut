/*
React single-file app (App.jsx) for the student's assignment.

How to use:
1. Create a new React app (recommended):
   npx create-react-app options-team --template cra-template-pwa
   cd options-team

2. Install TailwindCSS (recommended quick setup):
   Follow Tailwind docs quickly, or use CDN for simplicity.
   Quick local Tailwind setup (official):
   https://tailwindcss.com/docs/guides/create-react-app

3. Add images:
   Put your images in the project's public folder under /public/images/
   - public/images/max.jpg       (photo of Max)
   - public/images/polina.jpg    (photo of Polina)

4. Replace src/App.jsx with this file, or import the component.

5. Run locally:
   npm start

6. To deploy to GitHub Pages (simple):
   - Create a GitHub repo and push project
   - Install gh-pages: npm install --save-dev gh-pages
   - In package.json add:
       "homepage": "https://<your-github-username>.github.io/<repo-name>",
       scripts:
         "predeploy": "npm run build",
         "deploy": "gh-pages -d build"
   - Run: npm run deploy

Notes:
- This is a clean responsive React + Tailwind style page. If you don't want Tailwind,
  you can adapt classes to plain CSS.
- Images are referenced from public/images. Using import from src requires moving
  images into src and adjusting imports.

*/

import React from 'react';

export default function App(){
  const team = [
    {
      name: 'Max',
      role: 'Options Analyst',
      bio: `Max is a finance student specialized in derivatives and options pricing. He focuses on
real-case strategy backtests, risk metrics (Greeks), and explaining complex models in
simple terms.`,
      img: '/images/max.jpg'
    },
    {
      name: 'Polina',
      role: 'Research & Content',
      bio: `Polina creates educational content and visual explanations. She researches market
behavior, prepares short case studies and helps translate quantitative results into
presentations for peers.`,
      img: '/images/polina.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow">
        <div className="container mx-auto px-6 py-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">OptionsLab — Student Project</h1>
            <p className="text-sm text-gray-600">Exploring options trading: simple, practical, educational.</p>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#about" className="hover:underline">About</a>
            <a href="#options" className="hover:underline">Options 101</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-4">Learn options with a student team</h2>
            <p className="text-gray-700 leading-relaxed">
              OptionsLab is a short project created by university students to explain the basics of
              options trading and demonstrate how simple strategies work. The content is educational
              and not investment advice.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#about" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm shadow">Meet the team</a>
              <a href="#options" className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm">Options 101</a>
            </div>
          </div>
          <div className="bg-gradient-to-tr from-blue-50 to-white rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-2">Quick fact</div>
            <div className="text-2xl font-semibold">Call vs Put</div>
            <p className="mt-2 text-gray-700">A <strong>call</strong> gives the buyer the right to buy an asset; a <strong>put</strong> gives the right to sell.</p>
            <div className="mt-4 text-xs text-gray-500">Terms: strike price, premium, expiration, intrinsic value, time value.</div>
          </div>
        </section>

        <section id="about" className="mt-12">
          <h3 className="text-2xl font-bold mb-6">About the team</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(member => (
              <div key={member.name} className="bg-white rounded-2xl p-5 shadow hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold">{member.name}</div>
                    <div className="text-sm text-gray-500">{member.role}</div>
                  </div>
                </div>
                <p className="mt-4 text-gray-700 text-sm">{member.bio}</p>
                <div className="mt-4 flex gap-2">
                  <a className="text-xs border px-3 py-1 rounded-full" href="#">LinkedIn</a>
                  <a className="text-xs border px-3 py-1 rounded-full" href="#">Portfolio</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="options" className="mt-12 bg-white rounded-2xl p-6 shadow">
          <h3 className="text-2xl font-bold">Options 101</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold">What is an option?</h4>
              <p className="text-gray-700 text-sm mt-2">An option is a contract that gives the holder the right, but not the obligation, to buy or sell an underlying asset at a specified price before or at expiration.</p>
            </div>
            <div>
              <h4 className="font-semibold">Basic terms</h4>
              <ul className="text-gray-700 text-sm mt-2 list-disc pl-5">
                <li>Premium — price paid for the option</li>
                <li>Strike — price at which the asset can be bought/sold</li>
                <li>Expiration — date when the option expires</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 text-sm text-gray-600">Example simple strategy: <strong>Covered call</strong> — hold the stock and sell calls to generate income while limiting upside.</div>
        </section>

        <section id="contact" className="mt-12 text-center">
          <h4 className="text-lg font-semibold">Contact</h4>
          <p className="text-gray-700 text-sm mt-2">For questions about the project, email <a href="mailto:team@optionslab.example" className="text-blue-600">team@optionslab.example</a>.</p>
        </section>
      </main>

      <footer className="bg-white mt-12 border-t">
        <div className="container mx-auto px-6 py-6 text-sm text-gray-500 text-center">© OptionsLab — student project. Educational purposes only.</div>
      </footer>
    </div>
  );
}
