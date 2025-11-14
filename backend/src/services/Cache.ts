import NodeCache from 'node-cache';
import { ContentItem } from './ContentFetcherService';
const searchCache = new NodeCache({ stdTTL: 300 }); // 5 minutes cache
const contentCache = new NodeCache({ stdTTL: 1800 }); // 30 minutes cache

export class CacheService {

    static getCachedSearch(topic: string, frequency: string): ContentItem[] | null {
        const key = `search:${topic}:${frequency}`;
        return searchCache.get(key) || null;
    }

    static setCachedSearch(topic: string, frequency: string, results: ContentItem[]): void {
        const key = `search:${topic}:${frequency}`;
        searchCache.set(key, results);
    }

    static getCachedContent(url: string): string | null {
        return contentCache.get(`content:${url}`) || null;
    }

    static setCachedContent(url: string, content: string): void {
        contentCache.set(`content:${url}`, content);
    }
}