import { siteConfig, navigationConfig, heroConfig, aboutConfig, worksConfig, servicesConfig, philosophyConfig, whatWeDoConfig, metricsConfig, pricingConfig, testimonialsConfig, faqConfig, blogConfig, contactConfig, footerConfig, aiLabConfig, techStackConfig, processConfig } from '../config';

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';

/**
 * Generic fetch wrapper to hit the Strapi API.
 * In a real production environment, you would use populate=* to get all nested relations (like images).
 */
export async function fetchStrapiData(endpoint: string) {
    try {
        const response = await fetch(`${STRAPI_URL}/api/${endpoint}?populate=*`);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${endpoint} from Strapi: ${response.statusText}`);
        }
        const data = await response.json();

        // Strapi v5 often returns { data: { id, attributes: {...} } } or just { data: {...} }
        // We try to normalize this so the frontend just gets the properties it expects.
        if (data && data.data) {
            if (Array.isArray(data.data)) {
                return data.data.map((item: any) => ({ id: item.id, ...item.attributes, ...item })); // Flat return for collections
            }
            return { id: data.data.id, ...data.data.attributes, ...data.data }; // Flat return for single types
        }

        return data;
    } catch (error) {
        console.error(error);
        return null; // Fallback handled by the components
    }
}

/**
 * Submits a contact form message to the Strapi backend.
 */
export async function submitContactMessage(formData: any) {
    try {
        const response = await fetch(`${STRAPI_URL}/api/contact-messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            // Strapi v5 payload structure requires wrapping data in a "data" property
            body: JSON.stringify({ data: formData }),
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err?.error?.message || 'Failed to submit contact form');
        }

        return await response.json();
    } catch (error) {
        console.error('Error submitting contact form:', error);
        throw error;
    }
}

// ----------------------------------------------------------------------------
// DATA FETCHERS WITH FALLBACKS TO config.ts
// ----------------------------------------------------------------------------

export async function getSiteSettings() {
    const data = await fetchStrapiData('site-setting');
    return data || siteConfig;
}

export async function getNavigation() {
    const data = await fetchStrapiData('navigation');
    return data || navigationConfig;
}

export async function getHero() {
    const data = await fetchStrapiData('hero');
    return data || heroConfig;
}

export async function getAbout() {
    const data = await fetchStrapiData('about');
    return data || aboutConfig;
}

export async function getWorks() {
    const section = await fetchStrapiData('works-section');
    const projects = await fetchStrapiData('projects'); // Array
    return {
        ...worksConfig, // keep fallbacks for undefined properties
        ...section,
        projects: projects || worksConfig.projects
    };
}

export async function getServices() {
    const section = await fetchStrapiData('services-section');
    const services = await fetchStrapiData('services'); // Array
    return {
        ...servicesConfig,
        ...section,
        services: services || servicesConfig.services
    };
}

export async function getPhilosophy() {
    const data = await fetchStrapiData('philosophy');
    return data || philosophyConfig;
}

export async function getWhatWeDo() {
    const data = await fetchStrapiData('what-we-do');
    return data || whatWeDoConfig;
}

export async function getMetrics() {
    const data = await fetchStrapiData('metrics');
    return data || metricsConfig;
}

export async function getPricing() {
    const section = await fetchStrapiData('pricing-section');
    const plans = await fetchStrapiData('pricing-plans'); // Array
    return {
        ...pricingConfig,
        ...section,
        plans: plans || pricingConfig.plans
    };
}

export async function getTestimonials() {
    const section = await fetchStrapiData('testimonials-section');
    const testimonials = await fetchStrapiData('testimonials'); // Array
    return {
        ...testimonialsConfig,
        ...section,
        testimonials: testimonials || testimonialsConfig.testimonials
    };
}

export async function getFaq() {
    const section = await fetchStrapiData('faq-section');
    const faqs = await fetchStrapiData('faqs'); // Array
    return {
        ...faqConfig,
        ...section,
        faqs: faqs || faqConfig.faqs
    };
}

export async function getBlog() {
    const section = await fetchStrapiData('blog-section');
    const posts = await fetchStrapiData('blog-posts'); // Array
    return {
        ...blogConfig,
        ...section,
        posts: posts || blogConfig.posts
    };
}

export async function getContact() {
    return contactConfig; // The form text can be static for now, or you can add a contact-section type later.
}

export async function getFooter() {
    const data = await fetchStrapiData('footer');
    return data || footerConfig;
}

export async function getAILab() {
    const data = await fetchStrapiData('ai-lab');
    return data || aiLabConfig;
}

export async function getTechStack() {
    const data = await fetchStrapiData('tech-stack');
    return data || techStackConfig;
}

export async function getProcess() {
    const data = await fetchStrapiData('process');
    return data || processConfig;
}
