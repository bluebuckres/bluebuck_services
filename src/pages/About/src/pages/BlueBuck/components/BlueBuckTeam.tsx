import React from 'react';

interface TeamMember {
  name: string;
  role1: string;
  role2: string;
  image: string;
}

export const BlueBuckTeam: React.FC = () => {
  const team: TeamMember[] = [
    {
      name: "Arjun Banerjee",
      role1: "Co-Founder",
      role2: "& CTO",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2QLAcRvKtl1bMcKFZVgQejejj_LLx0JUQSBimOF5J96W25ApBrWrfkm7TLgvRUOql2cLGex2s2bsU-C7mC7R9XdDwIhrdUrQymvAjXpf0Tm-kNGj8zNMr7FzBq0kAjzKiqFxYTRe1qtKAcChlqHkoFu31OlIUVUiFMIlAtaI6X0FTknd2roPDBhPS2tbOpwHNv_jUPxbfHfcZKWOK2diCPP6tMMr0d2jFGcK2FIujAGnpv4A3kadvHfoJWgYmEQZPiFratZ4kf6U"
    },
    {
      name: "Priya Malhotra",
      role1: "Co-Founder &",
      role2: "Chief Data Scientist",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAl4-6eAKyHIdYKvu1EXe0NVwEA_ieZ7zor6JUk8VkTOLpt68eCk19UdAY5KnFTCcRdMGWEM_NceyIMaGH7rgp_LKwwK7RCySdxsFIvzcc8gh9KBKOCiPK4PBxs2gIKsj1HrsxEN3MvbOdp7l56PZapjHjcFk_wNHrP2s-LfE4nmvcMgnZzQRyGln1Ks91Q0qqceY0DPL7OiM4WnOgOBDbPqMpJgez_4jgDsWrbf3QxNiXpdruAiruRM5zD879EM6WYWZITeKoXC4c"
    },
    {
      name: "Rajesh Kumar",
      role1: "Lead Data",
      role2: "Engineer",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDu1YRLQGwmKFm0TVYUCt8anPhDTR5fwC2WN0c6TkcxiG3VvTrd4LlMGewSupDKtvIK1h3kl-ZrcfBP3SGUPimXmxShEbDBq-pX7gA8nWIOHsERVlQt24lkB1mLNtjqcKkIzJRuynp7P5Vfx4B-Y6V_GroJaF3yDA98ae2_iLN0W38M4iHIZtxGDase3AauTDamvj9ooaE0PztujbrtWo5X-7u2zXPYG0eyGr-etdxi9AJoW7ErE2u2CEl06hvHodreidEs7-EVsbU"
    },
    {
      name: "Sneha Chatterjee",
      role1: "Lead UI/UX",
      role2: "Designer",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnTzhf_uEzPaJxj6iezii_JNBX9trD9VV5fQTYmGqQgHsREh3Sq_pC0-45n3K6mK7Y1eWp3hHcrk9cHCTrmzJcxqyBwe6JfKoHvekzrEioFLkGydqFu69O4qkTetlXEz3K7rvAdvN2xN4Xq5NjvGoKNupBb-Ac58HRzSiSInXRJgYUK7-PGfBQtNiBiZZz2djSVfdVfXVrDVtHVAqV_dBJXqcw0AKBSsX-jT1zQBIIz0hvqNCJfxBwQNxe2-9n17HJZIM-kE1ifMo"
    },
    {
      name: "Vikram Singh",
      role1: "Senior DevOps",
      role2: "Engineer",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdLi29J6OAaITkDC7iZqQQkM6DUaFVI8X3TPzp4XOxLVDi9e1rN57YfEyt62-ctCnPanlBcGrjdlsVQCHSgemkmyfBxEe65KHZMe5DkpMZRv8VZcUZIEDZe6ncQW7Tt_F24UbIfuPGyxLqWNACz3_BUhK3bhpatpmjuPOM9RQql-DDA_QrdJn5otoUGl_s2Csnu86yHSUbcI8EN2ljunbQvRaVzPJiROp5eTwM3oz5BSes2H8pX8Ruboa94GHKXRnNCA8OcJsFmbE"
    },
    {
      name: "Amit Dutta",
      role1: "Full Stack Solutions",
      role2: "Architect",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC93OIT_bnYjjqzW7Vud6c1XiMyD4WC_beUzoDbq5WkfKN8f68H_JzQgvrj2eyWq42LjdeqBehnI54oQwJP72bqowehkTXArvedd1j_OjkjaEFdhpOFqDQDY0oHsl65v1gJZ3pOxJDtfZ22ypn_tdArZfejmx7hS2tE5qrGK5FL5dEKuJiRTARlUok3hcb2XqtC9AoDJPIxjWAA6ui5agC-QNgbMk-dRTcWxWaXcGF1aAHDBeeUdY3JqEeMkphWpYwQd-fVZlq1NPA"
    }
  ];

  return (
    <section className="py-20 bg-surface-dark/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 gradient-border-bottom pb-8">
          <h2 className="text-3xl font-bold mb-4">Meet the Engineers<br />Behind BlueBuck</h2>
          <p className="text-sm text-muted-dark max-w-xl mx-auto">No account managers. No sales teams. Just engineers, designers, and data scientists who love solving hard problems.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group">
              <div className="aspect-square bg-gray-800 rounded-lg mb-4 overflow-hidden relative">
                <img 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src={member.image} 
                  loading="lazy"
                />
              </div>
              <div className="flex justify-between items-end border-b border-gray-700 pb-2">
                <h3 className="font-bold text-lg">{member.name}</h3>
                <div className="text-right">
                  <p className="text-xs text-muted-dark">{member.role1}</p>
                  <p className="text-xs text-primary">{member.role2}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
