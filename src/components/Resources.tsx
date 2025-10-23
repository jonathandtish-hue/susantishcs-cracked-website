/**
 * Resources Section Component
 * 
 * Displays helpful resources, articles, and audio content
 */

import { PractitionerData, ResourceLink, AudioResource } from '@/types/practitioner';

interface ResourcesProps {
  data: Pick<PractitionerData, 'resources' | 'audioResources'>;
}

export default function Resources({ data }: ResourcesProps) {
  const { resources, audioResources } = data;

  if ((!resources || resources.length === 0) && (!audioResources || audioResources.length === 0)) {
    return null;
  }

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-light text-stone-800 mb-4 tracking-tight">
            Resources &amp; Inspiration
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed font-light">
            Helpful resources, articles, and content to support your journey
          </p>
        </div>

        {/* Audio Resources */}
        {audioResources && audioResources.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-light text-stone-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🎧</span>
              Audio Resources
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {audioResources.map((audio: AudioResource, index: number) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-emerald-50/50 to-teal-50/50 p-6 rounded-2xl border border-emerald-100/50"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                      <span className="text-white text-xl">▶️</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-base font-normal text-stone-800 mb-1">
                        {audio.title}
                      </h4>
                      {audio.description && (
                        <p className="text-sm text-stone-600 font-light">{audio.description}</p>
                      )}
                    </div>
                  </div>
                  <audio controls className="w-full h-9 rounded-lg" style={{ height: '36px' }}>
                    <source src={audio.url} type="audio/mpeg" />
                    Your browser does not support the audio element.
                  </audio>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Article Links */}
        {resources && resources.length > 0 && (
          <div>
            <h3 className="text-2xl md:text-3xl font-light text-stone-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">📖</span>
              Featured Articles &amp; Resources
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              {resources.map((resource: ResourceLink, index: number) => (
                <a
                  key={index}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-6 bg-stone-50 rounded-2xl hover:bg-stone-100/80 transition-all duration-300 border border-stone-200 hover:border-emerald-200 hover:shadow-sm group"
                >
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-emerald-200 transition-colors">
                    <span className="text-emerald-700 text-lg">📄</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-base font-normal text-stone-800 mb-2">
                      {resource.title}
                    </h4>
                    {resource.description && (
                      <p className="text-sm text-stone-600 mb-2 font-light">{resource.description}</p>
                    )}
                    {resource.category && (
                      <p className="text-xs text-stone-600 uppercase tracking-wider mb-3">{resource.category}</p>
                    )}
                    {/* External Link Indicator */}
                    <div className="flex items-center gap-1.5 text-xs text-stone-600 group-hover:text-emerald-600 transition-colors mt-2">
                      <svg 
                        className="w-3.5 h-3.5" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
                        />
                      </svg>
                      <span>Opens in new tab</span>
                    </div>
                  </div>
                  <span className="text-stone-400 text-lg group-hover:text-emerald-600 transition-colors flex-shrink-0">→</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
