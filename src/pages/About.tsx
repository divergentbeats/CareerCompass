import React from 'react';
import { Compass, Users, Heart, ShieldAlert } from 'lucide-react';

export const About = () => {
  return (
    <div className="bg-[#fafafa] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-prose mx-auto">
          <Compass className="w-12 h-12 text-black mx-auto mb-6" strokeWidth={2.5} />
          <h1>About Career Compass</h1>
          <p className="text-gray-500 leading-relaxed text-base">
            Empowering students across Karnataka with the right information to make informed decisions about their educational future.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-subtle border border-soft overflow-hidden mb-12">
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 border border-soft rounded-md flex items-center justify-center text-black">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-black tracking-tight">An NSS Initiative</h2>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Career Compass India is a project developed under the National Service Scheme (NSS) to address the information gap faced by students after completing their 10th and 12th standards. 
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our small student team recognized that while opportunities exist, many students from rural and semi-urban areas are unaware of the various pathways, scholarships, and government schemes available to them. This portal centralizes that information.
            </p>
          </div>
          <div className="bg-[#fafafa] p-6 border-t border-soft flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Heart className="w-6 h-6 text-black fill-black" />
            <span className="text-sm font-semibold text-black text-center sm:text-left">
              Built with purpose by student volunteers for the student community.
            </span>
          </div>
        </div>

        <div className="bg-[#fafafa] border border-soft rounded-lg p-8 mb-12">
          <div className="flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-bold text-black mb-2 tracking-tight">Disclaimer</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                Career Compass India is a non-commercial, student-led educational initiative. We are not an official government portal. While we strive to keep the scholarship, scheme, and college data accurate, it is intended for informational purposes only. Always verify details and deadlines on the respective official government websites before applying.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-8">Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-subtle border border-soft text-left hover-card transition-all">
              <h4 className="font-bold text-black mb-2 tracking-tight">Accessibility</h4>
              <p className="text-gray-500 text-sm leading-relaxed">Free information available to all students without any registration barriers.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-subtle border border-soft text-left hover-card transition-all">
              <h4 className="font-bold text-black mb-2 tracking-tight">Clarity</h4>
              <p className="text-gray-500 text-sm leading-relaxed">Simplifying complex educational pathways into easy-to-understand roadmaps.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-subtle border border-soft text-left hover-card transition-all">
              <h4 className="font-bold text-black mb-2 tracking-tight">Empowerment</h4>
              <p className="text-gray-500 text-sm leading-relaxed">Giving students the knowledge they need to build their own futures.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
