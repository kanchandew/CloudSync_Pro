import { useState } from 'react'

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Basic",
      monthlyPrice: 29,
      annualPrice: 290,
      description: "Perfect for small teams getting started",
      features: [
        "100GB Storage",
        "5 Team Members",
        "Basic Backup",
        "Email Support",
        "Standard Security",
      ],
      popular: false,
    },
    {
      name: "Pro",
      monthlyPrice: 79,
      annualPrice: 790,
      description: "For growing businesses",
      features: [
        "1TB Storage",
        "25 Team Members",
        "Automated Backups",
        "Priority Support",
        "Advanced Security",
        "Real-time Collaboration",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      monthlyPrice: 199,
      annualPrice: 1990,
      description: "For large organizations",
      features: [
        "Unlimited Storage",
        "Unlimited Team Members",
        "24/7 Automated Backups",
        "Dedicated Support",
        "Enterprise Security",
        "Advanced Collaboration",
        "Custom Integrations",
        "SLA Guarantee",
      ],
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark to-dark/95">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-400 mb-8">Choose the plan that fits your needs</p>
          
          {/* Toggle Switch */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-lg ${!isAnnual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-16 h-8 rounded-full transition-all duration-300 ${
                isAnnual ? 'bg-primary' : 'bg-gray-700'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                  isAnnual ? 'translate-x-8' : 'translate-x-0'
                }`}
              ></span>
            </button>
            <span className={`text-lg ${isAnnual ? 'text-white' : 'text-gray-500'}`}>
              Annual
              <span className="ml-2 text-sm text-primary">Save 17%</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`glass rounded-2xl p-8 border transition-all duration-300 transform hover:scale-105 ${
                plan.popular
                  ? 'border-primary/50 shadow-lg shadow-primary/20 relative'
                  : 'border-white/10 hover:border-primary/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold">
                    ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-400 ml-2">
                    /{isAnnual ? 'year' : 'month'}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-primary text-white hover:bg-blue-600 transform hover:scale-105'
                    : 'glass border border-white/20 text-white hover:border-primary/50'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing

