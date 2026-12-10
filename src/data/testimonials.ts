export interface TestimonialItem {
  id: string;
  clientName: string;
  designation: string;
  rating: 1 | 2 | 3 | 4 | 5;
  review: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: 'client-neha',
    clientName: 'Neha Gupta',
    designation: 'E-Commerce Store Owner',
    rating: 5,
    review:
      'Ajay handled both our custom storefront and backend automation setup. The process was smooth from day one, and the final system improved our daily order efficiency significantly.',
  },
  {
    id: 'client-sujal',
    clientName: 'Sujal Arora',
    designation: 'Startup Founder',
    rating: 5,
    review:
      'We hired Ajay for a full-stack web application build, and his execution was super structured. Everything was delivered on schedule with clean code quality and strong speed.',
  },
  {
    id: 'client-raj',
    clientName: 'Raj Kumar',
    designation: 'Product Manager',
    rating: 5,
    review:
      'Ajay built our responsive web platform with great attention to UI polish and scalability. Communication was clear throughout every milestone, and post-launch support was reliable.',
  },
  {
    id: 'client-lokesh',
    clientName: 'Lokesh Sharma',
    designation: 'Operations Lead',
    rating: 5,
    review:
      'His API integration and workflow automation work saved our team hours of repetitive manual data entry every week. Very dependable developer to collaborate with.',
  },
  {
    id: 'client-ananya',
    clientName: 'Ananya Verma',
    designation: 'Digital Brand Consultant',
    rating: 5,
    review:
      'Clean design sense paired with solid full-stack engineering. Ajay turned our rough wireframes into a fast, mobile-ready web experience that our clients immediately loved.',
  },
];
