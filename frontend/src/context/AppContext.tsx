import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    getSiteSettings,
    getNavigation,
    getHero,
    getAbout,
    getWorks,
    getServices,
    getPhilosophy,
    getWhatWeDo,
    getMetrics,
    getPricing,
    getTestimonials,
    getFaq,
    getBlog,
    getContact,
    getFooter,
    getAILab,
    getTechStack,
    getProcess
} from '../lib/api';

interface AppData {
    siteSettings: any;
    navigation: any;
    hero: any;
    about: any;
    works: any;
    services: any;
    philosophy: any;
    whatWeDo: any;
    metrics: any;
    pricing: any;
    testimonials: any;
    faq: any;
    blog: any;
    contact: any;
    footer: any;
    aiLab: any;
    techStack: any;
    process: any;
}

interface AppContextType {
    data: AppData | null;
    isLoading: boolean;
    error: Error | null;
}

const AppContext = createContext<AppContextType>({
    data: null,
    isLoading: true,
    error: null,
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [data, setData] = useState<AppData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        async function loadAllData() {
            try {
                setIsLoading(true);
                // Load everything in parallel
                const [
                    siteSettings, navigation, hero, about, works,
                    services, philosophy, whatWeDo, metrics,
                    pricing, testimonials, faq, blog,
                    contact, footer, aiLab, techStack, process
                ] = await Promise.all([
                    getSiteSettings(), getNavigation(), getHero(), getAbout(), getWorks(),
                    getServices(), getPhilosophy(), getWhatWeDo(), getMetrics(),
                    getPricing(), getTestimonials(), getFaq(), getBlog(),
                    getContact(), getFooter(), getAILab(), getTechStack(), getProcess()
                ]);

                setData({
                    siteSettings, navigation, hero, about, works,
                    services, philosophy, whatWeDo, metrics,
                    pricing, testimonials, faq, blog,
                    contact, footer, aiLab, techStack, process
                });
            } catch (err) {
                console.error("Failed to load CMS data", err);
                setError(err instanceof Error ? err : new Error('Unknown error loading data'));
            } finally {
                setIsLoading(false);
            }
        }

        loadAllData();
    }, []);

    return (
        <AppContext.Provider value={{ data, isLoading, error }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContent = () => useContext(AppContext);
