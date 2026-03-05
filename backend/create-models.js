const fs = require('fs');
const path = require('path');

const apiDir = path.join(__dirname, 'src', 'api');

const models = [
  {
    name: 'hero',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'text' },
      backgroundImage: { type: 'string' },
      servicesLabel: { type: 'string' },
      copyright: { type: 'string' }
    }
  },
  {
    name: 'about',
    kind: 'singleType',
    attributes: {
      titleLine1: { type: 'string' },
      titleLine2: { type: 'string' },
      description: { type: 'text' },
      image1: { type: 'string' },
      image1Alt: { type: 'string' },
      image2: { type: 'string' },
      image2Alt: { type: 'string' },
      authorImage: { type: 'string' },
      authorName: { type: 'string' },
      authorBio: { type: 'text' }
    }
  },
  {
    name: 'contact-message',
    kind: 'collectionType',
    attributes: {
      name: { type: 'string' },
      email: { type: 'string' },
      projectType: { type: 'string' },
      message: { type: 'text' },
      status: { type: 'enumeration', enum: ['new', 'read', 'archived'], default: 'new' }
    }
  },
  {
    name: 'project',
    kind: 'collectionType',
    attributes: {
      title: { type: 'string' },
      category: { type: 'string' },
      image: { type: 'string' }
    }
  },
  {
    name: 'works-section',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' }
    }
  },
  {
    name: 'service',
    kind: 'collectionType',
    attributes: {
      serviceId: { type: 'string' },
      title: { type: 'string' },
      description: { type: 'text' },
      image: { type: 'string' }
    }
  },
  {
    name: 'services-section',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' }
    }
  },
  {
    name: 'testimonial',
    kind: 'collectionType',
    attributes: {
      name: { type: 'string' },
      title: { type: 'string' },
      quote: { type: 'text' },
      image: { type: 'string' }
    }
  },
  {
    name: 'testimonials-section',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' }
    }
  },
  {
    name: 'pricing-plan',
    kind: 'collectionType',
    attributes: {
      name: { type: 'string' },
      price: { type: 'integer' },
      unit: { type: 'string' },
      featured: { type: 'boolean', default: false },
      features: { type: 'json' }
    }
  },
  {
    name: 'pricing-section',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' },
      ctaButtonText: { type: 'string' }
    }
  },
  {
    name: 'faq',
    kind: 'collectionType',
    attributes: {
      question: { type: 'string' },
      answer: { type: 'text' }
    }
  },
  {
    name: 'faq-section',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' }
    }
  },
  {
    name: 'blog-post',
    kind: 'collectionType',
    attributes: {
      title: { type: 'string' },
      excerpt: { type: 'text' },
      readTime: { type: 'string' },
      date: { type: 'string' },
      image: { type: 'string' },
      category: { type: 'string' }
    }
  },
  {
    name: 'blog-section',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' },
      allPostsLabel: { type: 'string' },
      readMoreLabel: { type: 'string' },
      readTimePrefix: { type: 'string' }
    }
  },
  {
    name: 'what-we-do',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' },
      items: { type: 'json' }
    }
  },
  {
    name: 'philosophy',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' },
      description: { type: 'text' },
      bullets: { type: 'json' },
      image: { type: 'string' }
    }
  },
  {
    name: 'ai-lab',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' },
      description: { type: 'text' },
      experiments: { type: 'json' },
      ctaText: { type: 'string' },
      image: { type: 'string' }
    }
  },
  {
    name: 'tech-stack',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      subtitle: { type: 'string' },
      technologies: { type: 'json' },
      capabilities: { type: 'json' }
    }
  },
  {
    name: 'process',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      steps: { type: 'json' }
    }
  },
  {
    name: 'metrics',
    kind: 'singleType',
    attributes: {
      title: { type: 'string' },
      metrics: { type: 'json' }
    }
  },
  {
    name: 'footer',
    kind: 'singleType',
    attributes: {
      marqueeText: { type: 'string' },
      marqueeHighlightChars: { type: 'json' },
      navLinks1: { type: 'json' },
      navLinks2: { type: 'json' },
      ctaText: { type: 'string' },
      ctaHref: { type: 'string' },
      copyright: { type: 'string' },
      tagline: { type: 'string' }
    }
  }
];

models.forEach(model => {
  const { name, kind, attributes } = model;
  const singularName = name;
  const pluralName = name.endsWith('s') ? name + 'es' : name + 's';
  const displayName = name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const collectionName = pluralName.replace(/-/g, '_');

  const modelDir = path.join(apiDir, name);
  const contentTypesDir = path.join(modelDir, 'content-types', name);
  const controllersDir = path.join(modelDir, 'controllers');
  const routesDir = path.join(modelDir, 'routes');
  const servicesDir = path.join(modelDir, 'services');

  [contentTypesDir, controllersDir, routesDir, servicesDir].forEach(dir => {
    fs.mkdirSync(dir, { recursive: true });
  });

  // schema.json
  const schema = {
    kind,
    collectionName,
    info: { singularName, pluralName, displayName, description: '' },
    options: { draftAndPublish: false },
    attributes
  };
  fs.writeFileSync(path.join(contentTypesDir, 'schema.json'), JSON.stringify(schema, null, 2));

  // controllers
  const controllerCode = `'use strict';\n\nconst { createCoreController } = require('@strapi/strapi').factories;\n\nmodule.exports = createCoreController('api::${name}.${name}');\n`;
  fs.writeFileSync(path.join(controllersDir, `${name}.js`), controllerCode);

  // routes
  const routeCode = `'use strict';\n\nconst { createCoreRouter } = require('@strapi/strapi').factories;\n\nmodule.exports = createCoreRouter('api::${name}.${name}');\n`;
  fs.writeFileSync(path.join(routesDir, `${name}.js`), routeCode);

  // services
  const serviceCode = `'use strict';\n\nconst { createCoreService } = require('@strapi/strapi').factories;\n\nmodule.exports = createCoreService('api::${name}.${name}');\n`;
  fs.writeFileSync(path.join(servicesDir, `${name}.js`), serviceCode);
  
  console.log(`Generated model: ${displayName}`);
});
