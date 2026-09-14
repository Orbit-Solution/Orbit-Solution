export const products = [
  {
    id: 'orbitnext', name: 'ORBITNext', category: 'Business Management', tagline: 'Complete business management, built around your business.',
    description: 'A connected platform for finance, accounting, inventory, sales, purchasing, operations, projects, and reporting.',
    overview: 'ORBITNext gives growing organizations one centralized environment for managing core business processes. Information flows between departments so teams can reduce repetitive work, improve visibility, and make faster decisions.',
    capabilities: ['Accounting & Finance', 'Inventory Management', 'Sales Management', 'Purchasing Management', 'Business Operations', 'Reporting & Business Visibility'],
  },
  {
    id: 'orbit-framework', name: 'Orbit Framework', category: 'Digital Platforms', tagline: 'Build digital solutions around the way your business works.',
    description: 'A flexible foundation for full-stack applications, internal tools, workflows, portals, and integrations.',
    overview: 'Orbit Framework helps organizations turn business requirements into practical digital solutions without forcing their processes into rigid software. Build focused tools or sophisticated platforms on a foundation designed to scale.',
    capabilities: ['Custom Business Applications', 'Internal Management Systems', 'Workflow Applications', 'Customer & Partner Portals', 'Data-Driven Applications', 'API & Integration Solutions'],
  },
  {
    id: 'orbit-hr', name: 'Orbit HR', category: 'People Operations', tagline: 'Modern human resource management for your organization.',
    description: 'A structured HR environment for employee records, attendance, leave, payroll, and everyday workforce processes.',
    overview: 'Orbit HR replaces fragmented spreadsheets and manual coordination with a single source of truth for workforce information. HR teams can manage the employee lifecycle and recurring approvals more efficiently as the organization grows.',
    capabilities: ['Employee Management', 'Attendance Management', 'Leave Management', 'Payroll Management', 'HR Workflows', 'Employee Information'],
  },
  {
    id: 'orbit-learning', name: 'Orbit Learning', category: 'Learning & Development', tagline: 'Transform knowledge into engaging digital learning.',
    description: 'Create, organize, manage, and deliver online learning experiences for employees, customers, and professional learners.',
    overview: 'Orbit Learning turns organizational knowledge into structured courses and learning programs that can be delivered consistently across locations and schedules.',
    capabilities: ['Corporate Training', 'Employee Onboarding', 'Professional Education', 'Customer Education', 'Skills Development', 'Centralized Learning Management'],
  },
  {
    id: 'orbit-insights', name: 'Orbit Insights', category: 'Analytics', tagline: 'Turn business data into actionable intelligence.',
    description: 'Interactive dashboards, reports, visualizations, and KPI monitoring for better decisions.',
    overview: 'Orbit Insights transforms raw business information into a practical decision-making resource. Bring important metrics together, understand trends, and give management teams a clearer view of performance.',
    capabilities: ['Interactive Dashboards', 'Business Reporting', 'Data Visualization', 'KPI Monitoring', 'Decision Support', 'Custom Reporting'],
  },
  {
    id: 'orbit-crm', name: 'Orbit CRM', category: 'Customer Relationships', tagline: 'Build better customer relationships. Grow your business.',
    description: 'Manage leads, contacts, opportunities, deals, follow-ups, and customer interactions throughout the sales journey.',
    overview: 'Orbit CRM gives customer-facing teams the visibility they need to understand every opportunity and take the next right action. Keep customer information, activities, and sales pipelines organized in one place.',
    capabilities: ['Lead Management', 'Contact Management', 'Deal Management', 'Customer Interactions', 'Sales Pipeline', 'Follow-Up Management'],
  },
  {
    id: 'orbit-helpdesk', name: 'Orbit Helpdesk', category: 'Customer Support', tagline: 'Deliver faster support. Create better customer experiences.',
    description: 'A centralized environment for tickets, customer issues, support workflows, communication, and resolutions.',
    overview: 'Orbit Helpdesk helps support teams organize requests, prioritize issues, track progress, and deliver a more consistent customer experience at scale.',
    capabilities: ['Ticket Management', 'Issue Tracking', 'Support Workflows', 'Customer Communication', 'Team Collaboration', 'Resolution Tracking'],
  },
  {
    id: 'orbit-whatsapp' , name: 'Orbit WhatsApp Bot', category: "Customer Engagement" , tagline: 'Take your orders, support, and marketing to WhatsApp with a Orbit AI Bot.' , description: 'A WhatsApp bot that can handle customer inquiries, take orders, and provide support for your business.' , overview: 'Orbit WhatsApp Bot allows businesses to engage with customers on the popular messaging platform. It can automate responses, process orders, and provide support, enhancing customer experience and streamlining operations.' , capabilities: ['Automated Responses', 'Order Processing', 'Customer Support', 'Marketing Campaigns', 'Integration with Business Systems', '24/7 Availability'],
  }
];

export const getProduct = (id) => products.find((product) => product.id === id);