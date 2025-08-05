import React, { useState } from 'react';
import { Check, Zap, Crown, Rocket } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async (planName, amount) => {
    try {
      await createSession();
      setPaid(true);
      alert(`Successfully upgraded to ${planName} plan!`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const plans = [
    {
      name: 'Free',
      icon: <Zap className="h-6 w-6" />,
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started with CloudBuddy',
      features: [
        '5 Cloud Resources',
        '2 Projects',
        '10 Workflow Executions/month',
        'Basic Monitoring',
        'Community Support',
        'Basic AI Assistant'
      ],
      limitations: [
        'Limited to AWS only',
        'Basic templates only',
        'No priority support'
      ],
      cta: 'Get Started',
      popular: false,
      current: true
    },
    {
      name: 'Pro',
      icon: <Crown className="h-6 w-6" />,
      price: { monthly: 29, yearly: 290 },
      description: 'For growing teams and serious DevOps workflows',
      features: [
        '100 Cloud Resources',
        'Unlimited Projects',
        '1,000 Workflow Executions/month',
        'Advanced Monitoring & Alerts',
        'Multi-Cloud Support (AWS, GCP, Azure)',
        'Advanced AI Assistant',
        'Custom Workflow Templates',
        'Priority Email Support'
      ],
      limitations: [],
      cta: 'Upgrade to Pro',
      popular: true,
      current: false
    },
    {
      name: 'Enterprise',
      icon: <Rocket className="h-6 w-6" />,
      price: { monthly: 99, yearly: 990 },
      description: 'For large organizations with complex infrastructure',
      features: [
        'Unlimited Cloud Resources',
        'Unlimited Projects',
        'Unlimited Workflow Executions',
        'Enterprise-Grade Monitoring',
        'All Cloud Providers',
        'Custom AI Models',
        'White-label Options',
        'Dedicated Account Manager',
        '24/7 Phone Support',
        'SLA Guarantees',
        'Custom Integrations',
        'Advanced Security Features'
      ],
      limitations: [],
      cta: 'Contact Sales',
      popular: false,
      current: false
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">
          Choose Your CloudBuddy Plan
        </h1>
        <p className="text-xl text-white/80 max-w-2xl mx-auto">
          Scale your DevOps automation with plans designed for teams of all sizes
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="glass p-1 rounded-lg">
          <div className="flex">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <span className="flex items-center space-x-2">
                <span>Yearly</span>
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded">
                  Save 17%
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative glass p-8 rounded-2xl ${
              plan.popular
                ? 'ring-2 ring-blue-400 transform scale-105'
                : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center space-y-4">
              <div className={`inline-flex p-3 rounded-lg ${
                plan.popular ? 'bg-blue-600' : 'bg-white/10'
              }`}>
                <div className="text-blue-400">
                  {plan.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="text-white/60">{plan.description}</p>
              
              <div className="space-y-2">
                <div className="text-4xl font-bold text-white">
                  ${plan.price[billingCycle]}
                  {plan.price[billingCycle] > 0 && (
                    <span className="text-lg text-white/60 font-normal">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  )}
                </div>
                {billingCycle === 'yearly' && plan.price.yearly > 0 && (
                  <div className="text-white/60 text-sm">
                    ${(plan.price.yearly / 12).toFixed(0)}/month billed annually
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <h4 className="font-medium text-white">What's included:</h4>
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {plan.limitations.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-medium text-white/60 text-sm">Limitations:</h4>
                  <ul className="mt-2 space-y-1">
                    {plan.limitations.map((limitation, limitIndex) => (
                      <li key={limitIndex} className="text-white/50 text-sm">
                        • {limitation}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-8">
              {plan.current ? (
                <button
                  disabled
                  className="w-full bg-gray-600 text-white py-3 px-6 rounded-lg font-medium cursor-not-allowed"
                >
                  Current Plan
                </button>
              ) : plan.name === 'Enterprise' ? (
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all btn-hover">
                  {plan.cta}
                </button>
              ) : (
                <button
                  onClick={() => handlePayment(plan.name, plan.price[billingCycle])}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all btn-hover ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {plan.cta}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="glass p-8 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-medium text-white">Can I change plans anytime?</h3>
            <p className="text-white/70">
              Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-medium text-white">What payment methods do you accept?</h3>
            <p className="text-white/70">
              We accept all major credit cards and cryptocurrency payments through our secure payment system.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-medium text-white">Is there a free trial for paid plans?</h3>
            <p className="text-white/70">
              Yes! All paid plans come with a 14-day free trial. No credit card required to start.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-medium text-white">What kind of support is included?</h3>
            <p className="text-white/70">
              Free plan includes community support, Pro includes email support, and Enterprise includes 24/7 phone support.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center space-y-6">
        <h2 className="text-3xl font-bold text-white">
          Ready to supercharge your DevOps workflow?
        </h2>
        <p className="text-xl text-white/80">
          Join thousands of teams already using CloudBuddy to automate their infrastructure.
        </p>
        <button
          onClick={() => handlePayment('Pro', plans[1].price[billingCycle])}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all btn-hover text-lg"
        >
          Start Your Free Trial
        </button>
      </div>
    </div>
  );
};

export default PricingPage;