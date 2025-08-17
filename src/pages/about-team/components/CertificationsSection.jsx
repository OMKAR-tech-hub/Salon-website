import React from 'react';
import Icon from '../../../components/AppIcon';

const CertificationsSection = () => {
  const certifications = [
    {
      icon: 'Award',
      title: 'Licensed Cosmetology School',
      description: 'All stylists are graduates of accredited cosmetology programs',
      year: '2004-2024'
    },
    {
      icon: 'Shield',
      title: 'Health & Safety Certified',
      description: 'Compliant with all state health and safety regulations',
      year: 'Updated 2024'
    },
    {
      icon: 'Star',
      title: 'Professional Beauty Association',
      description: 'Active members of the Professional Beauty Association',
      year: 'Since 2005'
    },
    {
      icon: 'Sparkles',
      title: 'Advanced Color Certification',
      description: 'Specialized training in advanced coloring techniques',
      year: '2023-2024'
    }
  ];

  const awards = [
    {
      title: 'Best Salon of the Year',
      organization: 'City Beauty Awards',
      year: '2023'
    },
    {
      title: 'Excellence in Customer Service',
      organization: 'Local Business Association',
      year: '2022'
    },
    {
      title: 'Top Rated Salon',
      organization: 'Beauty Industry Magazine',
      year: '2021'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Certifications & Awards
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Our commitment to excellence is recognized through professional certifications and industry awards.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications?.map((cert, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 border border-border hover:shadow-soft transition-shadow duration-200"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Icon name={cert?.icon} size={20} className="text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                {cert?.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground mb-3 leading-relaxed">
                {cert?.description}
              </p>
              <p className="font-caption text-xs text-primary font-medium">
                {cert?.year}
              </p>
            </div>
          ))}
        </div>

        {/* Awards Section */}
        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-soft">
          <div className="text-center mb-8">
            <h3 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-2">
              Recent Awards
            </h3>
            <p className="font-body text-muted-foreground">
              Recognition from industry leaders and local community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {awards?.map((award, index) => (
              <div
                key={index}
                className="text-center p-6 bg-muted rounded-lg border border-border"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Trophy" size={24} className="text-primary" />
                </div>
                <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {award?.title}
                </h4>
                <p className="font-body text-sm text-muted-foreground mb-1">
                  {award?.organization}
                </p>
                <p className="font-caption text-xs text-primary font-medium">
                  {award?.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;